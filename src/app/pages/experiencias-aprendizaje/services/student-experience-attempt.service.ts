import { Injectable } from '@angular/core';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  where
} from 'firebase/firestore';

import { auth, db } from '../../../../environments/firebase.config';
import {
  CreateStudentExperienceAttemptInput,
  StudentExperienceAttempt,
  StudentExperienceAttemptWithId,
  UpdateStudentExperienceAttemptInput
} from '../models';
import { StudentExperienceAttemptCacheService } from './student-experience-attempt-cache.service';

const ATTEMPTS_COLLECTION = 'experienceAttempts';
const COUNTERS_COLLECTION = 'experienceAttemptCounters';

@Injectable({ providedIn: 'root' })
export class StudentExperienceAttemptService {
  constructor(private readonly cache: StudentExperienceAttemptCacheService) {}

  /**
   * Crea un intento con número secuencial asignado dentro de una transacción.
   * La identidad nunca se recibe del formulario: procede de Firebase Auth.
   */
  async create(
    input: CreateStudentExperienceAttemptInput
  ): Promise<StudentExperienceAttemptWithId> {
    const studentId = this.requireAuthenticatedUid();
    this.validateCreateInput(input);

    const attemptRef = doc(collection(db, ATTEMPTS_COLLECTION));
    const counterRef = doc(
      db,
      'users',
      studentId,
      COUNTERS_COLLECTION,
      this.safeDocumentId(input.experienceId)
    );

    const created = await runTransaction(db, async (transaction) => {
      const counterSnapshot = await transaction.get(counterRef);
      const previous = counterSnapshot.exists()
        ? Number(counterSnapshot.data()['lastAttemptNumber'] ?? 0)
        : 0;

      if (!Number.isSafeInteger(previous) || previous < 0) {
        throw new Error('El contador de intentos tiene un valor inválido.');
      }

      const attemptNumber = previous + 1;
      const now = Timestamp.now();

      const attempt: StudentExperienceAttempt = {
        studentId,
        experienceId: input.experienceId.trim(),
        packageVersion: input.packageVersion.trim(),
        attemptNumber,
        status: 'in_progress',
        ...(input.academicContext ? { academicContext: input.academicContext } : {}),
        missions: [],
        laboratories: [],
        progress: {
          completedMissions: 0,
          totalMissions: 0,
          completedLaboratories: 0,
          totalLaboratories: 0,
          percentage: 0
        },
        evidences: [],
        startedAt: now,
        updatedAt: now,
        schemaVersion: 1
      };

      transaction.set(counterRef, {
        lastAttemptNumber: attemptNumber,
        updatedAt: serverTimestamp()
      });
      transaction.set(attemptRef, attempt);

      return { ...attempt, attemptId: attemptRef.id };
    });

    this.cache.save(created);
    return created;
  }

  /** Lee un intento únicamente dentro del ámbito del usuario autenticado. */
  async get(
    experienceId: string,
    attemptId: string
  ): Promise<StudentExperienceAttemptWithId | null> {
    const studentId = this.requireAuthenticatedUid();
    let snapshot: Awaited<ReturnType<typeof getDoc>>;
    try {
      snapshot = await getDoc(doc(db, ATTEMPTS_COLLECTION, attemptId));
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code === 'unavailable' || code === 'deadline-exceeded') {
        const cached = this.cache.read(studentId, experienceId, attemptId);
        if (
          cached &&
          cached.studentId === studentId &&
          cached.experienceId === experienceId
        ) {
          return cached;
        }
      }
      throw error;
    }

    if (!snapshot.exists()) return null;

    const data = snapshot.data() as StudentExperienceAttempt;
    if (
      data.studentId !== studentId ||
      data.experienceId !== experienceId
    ) {
      throw new Error('El intento solicitado no pertenece a la cuenta autenticada.');
    }

    const result = { ...data, attemptId: snapshot.id };
    this.cache.save(result);
    return result;
  }

  /** Lista intentos del estudiante autenticado para una experiencia concreta. */
  async listByExperience(
    experienceId: string
  ): Promise<StudentExperienceAttemptWithId[]> {
    const studentId = this.requireAuthenticatedUid();
    if (!experienceId.trim()) throw new Error('La experiencia es obligatoria.');

    const attemptsQuery = query(
      collection(db, ATTEMPTS_COLLECTION),
      where('studentId', '==', studentId),
      where('experienceId', '==', experienceId),
      orderBy('startedAt', 'desc'),
      limit(100)
    );

    const snapshot = await getDocs(attemptsQuery);
    const attempts = snapshot.docs.map((item) => ({
      ...(item.data() as StudentExperienceAttempt),
      attemptId: item.id
    }));

    attempts.forEach((attempt) => this.cache.save(attempt));
    return attempts;
  }

  /**
   * Actualiza únicamente campos pedagógicos mutables. La propiedad studentId,
   * experienceId, packageVersion y attemptNumber nunca se aceptan aquí.
   */
  async update(
    experienceId: string,
    attemptId: string,
    changes: UpdateStudentExperienceAttemptInput
  ): Promise<StudentExperienceAttemptWithId> {
    const studentId = this.requireAuthenticatedUid();
    this.validateUpdateInput(changes);

    const attemptRef = doc(db, ATTEMPTS_COLLECTION, attemptId);

    const updated = await runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(attemptRef);
      if (!snapshot.exists()) throw new Error('El intento no existe.');

      const current = snapshot.data() as StudentExperienceAttempt;
      if (
        current.studentId !== studentId ||
        current.experienceId !== experienceId
      ) {
        throw new Error('No tienes autorización para modificar este intento.');
      }

      const allowedFields = [
        'status',
        'diagnostic',
        'missions',
        'laboratories',
        'finalAssessment',
        'progress',
        'evidences',
        'completedAt',
        'submittedAt'
      ] as const;
      const safeChanges = Object.fromEntries(
        Object.entries(changes).filter(([key]) =>
          (allowedFields as readonly string[]).includes(key)
        )
      );
      if (Object.keys(safeChanges).length !== Object.keys(changes).length) {
        throw new Error('La actualización contiene campos no permitidos.');
      }

      const updatePayload = { ...safeChanges, updatedAt: Timestamp.now() };
      transaction.set(attemptRef, updatePayload, { merge: true });

      return {
        ...current,
        ...updatePayload,
        attemptId
      };
    });

    this.cache.save(updated);
    return updated;
  }

  private requireAuthenticatedUid(): string {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      throw new Error('Debes iniciar sesión antes de acceder a tus experiencias.');
    }
    return uid;
  }

  private validateCreateInput(input: CreateStudentExperienceAttemptInput): void {
    if (!input.experienceId?.trim()) throw new Error('experienceId es obligatorio.');
    if (!input.packageVersion?.trim()) throw new Error('packageVersion es obligatorio.');
  }

  private validateUpdateInput(changes: UpdateStudentExperienceAttemptInput): void {
    if (!changes || Object.keys(changes).length === 0) {
      throw new Error('Debes proporcionar al menos un campo para actualizar.');
    }
    const allowedFields = new Set([
      'status',
      'diagnostic',
      'missions',
      'laboratories',
      'finalAssessment',
      'progress',
      'evidences',
      'completedAt',
      'submittedAt'
    ]);
    if (Object.keys(changes).some((key) => !allowedFields.has(key))) {
      throw new Error('La actualización contiene campos no permitidos.');
    }
  }

  private safeDocumentId(value: string): string {
    // Un ID determinista y válido para el documento contador.
    return encodeURIComponent(value.trim());
  }
}
