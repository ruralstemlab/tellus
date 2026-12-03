// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('firebase/firestore', () => ({
  Timestamp: class Timestamp {
    constructor(readonly seconds: number, readonly nanoseconds: number) {}
    toMillis() { return this.seconds * 1000 + this.nanoseconds / 1_000_000; }
    static fromMillis(value: number) {
      return new this(Math.floor(value / 1000), (value % 1000) * 1_000_000);
    }
  }
}));

import { Timestamp } from 'firebase/firestore';
import { StudentExperienceAttemptCacheService } from './student-experience-attempt-cache.service';

class MemoryIndexedDb {
  private readonly records = new Map<string, unknown>();

  async put(_store: 'attempts' | 'queue', value: { key?: string }) {
    if (!value.key) throw new Error('Missing key');
    this.records.set(value.key, structuredClone(value));
  }

  async get<T>(_store: 'attempts' | 'queue', key: IDBValidKey): Promise<T | undefined> {
    return structuredClone(this.records.get(String(key))) as T | undefined;
  }

  async getAllByStudent<T>(_store: 'attempts' | 'queue', studentId: string): Promise<T[]> {
    return [...this.records.values()]
      .filter((value) => (value as { studentId?: string }).studentId === studentId)
      .map((value) => structuredClone(value) as T);
  }

  async delete(_store: 'attempts' | 'queue', key: IDBValidKey) {
    this.records.delete(String(key));
  }
}

function attempt(studentId: string, attemptId: string) {
  const now = Timestamp.fromMillis(1_800_000_000_000);
  return {
    studentId,
    experienceId: 'exp-geometry',
    packageVersion: '1.0.0',
    attemptNumber: 1,
    status: 'in_progress' as const,
    missions: [],
    laboratories: [],
    progress: { completedMissions: 0, totalMissions: 0, completedLaboratories: 0, totalLaboratories: 0, percentage: 0 },
    evidences: [],
    startedAt: now,
    updatedAt: now,
    schemaVersion: 1 as const,
    attemptId
  };
}

describe('StudentExperienceAttemptCacheService', () => {
  let database: MemoryIndexedDb;
  let cache: StudentExperienceAttemptCacheService;

  beforeEach(() => {
    database = new MemoryIndexedDb();
    cache = new StudentExperienceAttemptCacheService(database as never);
    localStorage.clear();
  });

  it('isolates identical experience and attempt IDs between student accounts', async () => {
    await cache.save(attempt('student-A', 'attempt-1'));
    await cache.save(attempt('student-B', 'attempt-1'));

    expect((await cache.read('student-A', 'exp-geometry', 'attempt-1'))?.studentId).toBe('student-A');
    expect((await cache.read('student-B', 'exp-geometry', 'attempt-1'))?.studentId).toBe('student-B');
    expect(await cache.read('student-C', 'exp-geometry', 'attempt-1')).toBeNull();
  });

  it('round-trips Firestore Timestamp values through the local cache', async () => {
    const source = attempt('student-A', 'attempt-1');
    await cache.save(source);

    const restored = await cache.read('student-A', 'exp-geometry', 'attempt-1');
    expect(restored?.startedAt).toBeInstanceOf(Timestamp);
    expect(restored?.startedAt.toMillis()).toBe(source.startedAt.toMillis());
  });

  it('lists only attempts belonging to the requested student and experience', async () => {
    await cache.save(attempt('student-A', 'attempt-1'));
    await cache.save({ ...attempt('student-A', 'attempt-2'), experienceId: 'exp-algebra' });
    await cache.save(attempt('student-B', 'attempt-3'));

    const result = await cache.listByExperience('student-A', 'exp-geometry');
    expect(result.map((item) => item.attemptId)).toEqual(['attempt-1']);
  });

  it('migrates a legacy localStorage attempt without deleting its original record', async () => {
    const legacy = attempt('student-A', 'legacy-attempt');
    const key = 'tellus.experience-attempt.v1.student-A.exp-geometry.legacy-attempt';
    localStorage.setItem(key, JSON.stringify({
      ...legacy,
      startedAt: { __tellusTimestamp: legacy.startedAt.toMillis() },
      updatedAt: { __tellusTimestamp: legacy.updatedAt.toMillis() }
    }));

    const restored = await cache.read('student-A', 'exp-geometry', 'legacy-attempt');

    expect(restored?.attemptId).toBe('legacy-attempt');
    expect(localStorage.getItem(key)).not.toBeNull();
    expect((await cache.listByExperience('student-A', 'exp-geometry'))).toHaveLength(1);
  });

  it('rejects empty identity keys', async () => {
    await expect(cache.read('', 'exp-geometry', 'attempt-1')).rejects.toThrow('UID');
  });
});
