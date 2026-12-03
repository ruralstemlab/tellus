import { Injectable } from '@angular/core';
import { Timestamp } from 'firebase/firestore';

import { StudentExperienceAttemptWithId } from '../models';

/**
 * Caché local auxiliar. Cada entrada queda aislada por UID, experiencia e
 * intento. Firestore sigue siendo la persistencia autoritativa.
 */
@Injectable({ providedIn: 'root' })
export class StudentExperienceAttemptCacheService {
  private readonly prefix = 'tellus.experience-attempt.v1';

  save(attempt: StudentExperienceAttemptWithId): void {
    this.assertBrowserStorage();
    const key = this.buildKey(
      attempt.studentId,
      attempt.experienceId,
      attempt.attemptId
    );

    const serialized = JSON.stringify(attempt, (_property, value: unknown) => {
      if (value instanceof Timestamp) {
        return { __tellusTimestamp: value.toMillis() };
      }
      return value;
    });

    window.localStorage.setItem(key, serialized);
  }

  read(
    studentId: string,
    experienceId: string,
    attemptId: string
  ): StudentExperienceAttemptWithId | null {
    this.assertBrowserStorage();
    const serialized = window.localStorage.getItem(
      this.buildKey(studentId, experienceId, attemptId)
    );

    if (!serialized) return null;

    return JSON.parse(serialized, (_property, value: unknown) => {
      if (
        value &&
        typeof value === 'object' &&
        '__tellusTimestamp' in value &&
        typeof (value as { __tellusTimestamp: unknown }).__tellusTimestamp === 'number'
      ) {
        return Timestamp.fromMillis(
          (value as { __tellusTimestamp: number }).__tellusTimestamp
        );
      }
      return value;
    }) as StudentExperienceAttemptWithId;
  }

  remove(studentId: string, experienceId: string, attemptId: string): void {
    this.assertBrowserStorage();
    window.localStorage.removeItem(
      this.buildKey(studentId, experienceId, attemptId)
    );
  }

  private buildKey(studentId: string, experienceId: string, attemptId: string): string {
    if (!studentId || !experienceId || !attemptId) {
      throw new Error('UID, experiencia e intento son obligatorios para acceder a la caché.');
    }

    return [
      this.prefix,
      encodeURIComponent(studentId),
      encodeURIComponent(experienceId),
      encodeURIComponent(attemptId)
    ].join('.');
  }

  private assertBrowserStorage(): void {
    if (typeof window === 'undefined' || !window.localStorage) {
      throw new Error('La caché local no está disponible en este entorno.');
    }
  }
}
