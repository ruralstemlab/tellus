import { Injectable } from '@angular/core';
import { Timestamp } from 'firebase/firestore';

import { StudentExperienceAttemptWithId } from '../models';
import { StudentExperienceIndexedDbService } from './student-experience-indexed-db.service';

/** Caché de trabajo offline aislada por UID, experiencia e intento. */
@Injectable({ providedIn: 'root' })
export class StudentExperienceAttemptCacheService {
  constructor(private readonly database: StudentExperienceIndexedDbService) {}

  async save(attempt: StudentExperienceAttemptWithId): Promise<void> {
    const key = this.buildKey(attempt.studentId, attempt.experienceId, attempt.attemptId);
    await this.database.put('attempts', {
      key,
      studentId: attempt.studentId,
      experienceId: attempt.experienceId,
      experienceKey: `${attempt.studentId}::${attempt.experienceId}`,
      attemptId: attempt.attemptId,
      payload: this.encode(attempt)
    });
  }

  async read(studentId: string, experienceId: string, attemptId: string): Promise<StudentExperienceAttemptWithId | null> {
    const record = await this.database.get<{
      key: string; studentId: string; experienceId: string; attemptId: string; payload: unknown;
    }>('attempts', this.buildKey(studentId, experienceId, attemptId));
    if (!record || record.studentId !== studentId || record.experienceId !== experienceId) return null;
    return this.decode(record.payload) as StudentExperienceAttemptWithId;
  }

  async listByExperience(studentId: string, experienceId: string): Promise<StudentExperienceAttemptWithId[]> {
    const records = await this.database.getAllByStudent<{
      key: string; studentId: string; experienceId: string; payload: unknown;
    }>('attempts', studentId);
    return records
      .filter((record) => record.studentId === studentId && record.experienceId === experienceId)
      .map((record) => this.decode(record.payload) as StudentExperienceAttemptWithId);
  }

  async remove(studentId: string, experienceId: string, attemptId: string): Promise<void> {
    await this.database.delete('attempts', this.buildKey(studentId, experienceId, attemptId));
  }

  private buildKey(studentId: string, experienceId: string, attemptId: string): string {
    if (!studentId || !experienceId || !attemptId) {
      throw new Error('UID, experiencia e intento son obligatorios para acceder al expediente local.');
    }
    return [studentId, experienceId, attemptId].map(encodeURIComponent).join('::');
  }

  private encode(value: unknown): unknown {
    if (value instanceof Timestamp) return { __tellusTimestamp: value.toMillis() };
    if (Array.isArray(value)) return value.map((item) => this.encode(item));
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, this.encode(item)]));
    }
    return value;
  }

  private decode(value: unknown): unknown {
    if (Array.isArray(value)) return value.map((item) => this.decode(item));
    if (value && typeof value === 'object') {
      if ('__tellusTimestamp' in value && typeof (value as { __tellusTimestamp: unknown }).__tellusTimestamp === 'number') {
        return Timestamp.fromMillis((value as { __tellusTimestamp: number }).__tellusTimestamp);
      }
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, this.decode(item)]));
    }
    return value;
  }
}
