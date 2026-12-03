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
    const key = this.buildKey(studentId, experienceId, attemptId);
    const record = await this.database.get<{
      key: string; studentId: string; experienceId: string; attemptId: string; payload: unknown;
    }>('attempts', key);
    if (record && record.studentId === studentId && record.experienceId === experienceId) {
      return this.decode(record.payload) as StudentExperienceAttemptWithId;
    }

    // Migración no destructiva de la caché localStorage de la versión anterior.
    if (typeof localStorage !== 'undefined') {
      const legacyKey = ['tellus.experience-attempt.v1', studentId, experienceId, attemptId]
        .map((part, index) => index === 0 ? part : encodeURIComponent(part)).join('.');
      const legacy = localStorage.getItem(legacyKey);
      if (legacy) {
        const attempt = this.decode(JSON.parse(legacy)) as StudentExperienceAttemptWithId;
        if (attempt.studentId === studentId && attempt.experienceId === experienceId) {
          await this.save(attempt);
          return attempt;
        }
      }
    }
    return null;
  }

  async listByExperience(studentId: string, experienceId: string): Promise<StudentExperienceAttemptWithId[]> {
    const records = await this.database.getAllByStudent<{
      key: string; studentId: string; experienceId: string; payload: unknown;
    }>('attempts', studentId);
    const attempts = records
      .filter((record) => record.studentId === studentId && record.experienceId === experienceId)
      .map((record) => this.decode(record.payload) as StudentExperienceAttemptWithId);

    // Copia datos antiguos sin borrar el origen hasta verificar su lectura.
    if (typeof localStorage !== 'undefined') {
      const prefix = `tellus.experience-attempt.v1.${encodeURIComponent(studentId)}.${encodeURIComponent(experienceId)}.`;
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (!key?.startsWith(prefix)) continue;
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const attempt = this.decode(JSON.parse(raw)) as StudentExperienceAttemptWithId;
        if (attempt.studentId === studentId && attempt.experienceId === experienceId &&
            !attempts.some((item) => item.attemptId === attempt.attemptId)) {
          await this.save(attempt);
          attempts.push(attempt);
        }
      }
    }
    return attempts;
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
