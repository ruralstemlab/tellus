// @vitest-environment jsdom
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn().mockReturnValue({})
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn().mockReturnValue({})
}));

vi.mock('firebase/storage', () => ({
  getStorage: vi.fn().mockReturnValue({})
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn().mockReturnValue({}),
  collection: vi.fn((_db: unknown, name: string) => ({ name })),
  doc: vi.fn((_collection: unknown, id?: string) => ({ id: id ?? `generated-${Math.random().toString(36).slice(2)}` })),
  Timestamp: class Timestamp {
    constructor(readonly seconds: number, readonly nanoseconds: number) {}
    toMillis() { return this.seconds * 1000 + this.nanoseconds / 1_000_000; }
    static fromMillis(value: number) {
      return new this(Math.floor(value / 1000), (value % 1000) * 1_000_000);
    }
  }
}));

import { StudentExperienceIndexedDbService } from './student-experience-indexed-db.service';
import { StudentExperienceAttemptQueueService } from './student-experience-attempt-queue.service';

class MemoryIndexedDb {
  private readonly stores = new Map<string, Map<string, unknown>>([
    ['attempts', new Map()],
    ['queue', new Map()]
  ]);

  async put(store: 'attempts' | 'queue', value: { key?: string; operationId?: string }) {
    const key = store === 'attempts' ? value.key : value.operationId;
    if (!key) throw new Error('Missing key');
    this.stores.get(store)!.set(key, structuredClone(value));
  }

  async get<T>(store: 'attempts' | 'queue', key: IDBValidKey): Promise<T | undefined> {
    return structuredClone(this.stores.get(store)!.get(String(key))) as T | undefined;
  }

  async getAllByStudent<T>(store: 'attempts' | 'queue', studentId: string): Promise<T[]> {
    return [...this.stores.get(store)!.values()]
      .filter((value) => (value as { studentId?: string }).studentId === studentId)
      .map((value) => structuredClone(value) as T);
  }
}

describe('StudentExperienceAttemptQueueService', () => {
  let database: MemoryIndexedDb;
  let service: StudentExperienceAttemptQueueService;

  beforeEach(() => {
    database = new MemoryIndexedDb();
    TestBed.configureTestingModule({
      providers: [
        StudentExperienceAttemptQueueService,
        { provide: StudentExperienceIndexedDbService, useValue: database }
      ]
    });
    service = TestBed.inject(StudentExperienceAttemptQueueService);
    localStorage.clear();
  });

  it('stores creation operations under the authenticated student partition', async () => {
    const operation = await service.enqueueCreate('student-A', {
      experienceId: 'exp-geometry',
      packageVersion: '1.0.0'
    });

    expect(operation.studentId).toBe('student-A');
    expect(operation.experienceId).toBe('exp-geometry');
    expect(operation.status).toBe('pending');
    expect(operation.kind).toBe('create');
    expect((await service.list('student-A')).map((item) => item.operationId)).toContain(operation.operationId);
    expect(await service.list('student-B')).toEqual([]);
  });

  it('preserves a reserved attempt ID when a request is retried after a network failure', async () => {
    const operation = await service.enqueueCreate(
      'student-A',
      { experienceId: 'exp-geometry', packageVersion: '1.0.0' },
      'reserved-attempt-123'
    );

    expect(operation.attemptId).toBe('reserved-attempt-123');
  });

  it('keeps updates ordered after the create operation', async () => {
    const created = await service.enqueueCreate('student-A', {
      experienceId: 'exp-geometry',
      packageVersion: '1.0.0'
    });
    const updated = await service.enqueueUpdate(
      'student-A',
      'exp-geometry',
      created.attemptId,
      { progress: { completedMissions: 1, totalMissions: 3, completedLaboratories: 0, totalLaboratories: 1, percentage: 25 } }
    );

    const operations = await service.list('student-A');
    expect(operations.map((item) => item.operationId)).toEqual([created.operationId, updated.operationId]);
  });

  it('rejects reading a queue without a UID', async () => {
    await expect(service.list('')).rejects.toThrow('UID');
  });

  it('migrates only the matching student queue and removes its old key after copying', async () => {
    const legacyKey = 'tellus.experience-attempt-queue.v1.student-A';
    localStorage.setItem(legacyKey, JSON.stringify([{
      operationId: 'legacy-op-1',
      studentId: 'student-A',
      experienceId: 'exp-geometry',
      attemptId: 'legacy-attempt-1',
      createdAt: 10,
      status: 'pending',
      kind: 'update',
      changes: { status: 'completed' }
    }]));

    const migrated = await service.list('student-A');

    expect(migrated).toHaveLength(1);
    expect(migrated[0].operationId).toBe('legacy-op-1');
    expect(localStorage.getItem(legacyKey)).toBeNull();
    expect(await service.list('student-B')).toEqual([]);
  });

  it('does not delete a malformed legacy queue', async () => {
    const legacyKey = 'tellus.experience-attempt-queue.v1.student-A';
    localStorage.setItem(legacyKey, JSON.stringify([{ operationId: 'foreign', studentId: 'student-B' }]));

    await expect(service.list('student-A')).rejects.toThrow('otra cuenta');
    expect(localStorage.getItem(legacyKey)).not.toBeNull();
  });

  it('marks an operation as synced and supports retrying failed operations', async () => {
    const operation = await service.enqueueCreate('student-A', {
      experienceId: 'exp-geometry',
      packageVersion: '1.0.0'
    });

    await service.setStatus('student-A', operation.operationId, 'error', 'temporary');
    expect(await service.retryErrors('student-A')).toBe(1);
    expect((await service.list('student-A'))[0].status).toBe('pending');

    await service.setStatus('student-A', operation.operationId, 'synced');
    expect((await service.list('student-A'))[0].status).toBe('synced');
  });
});
