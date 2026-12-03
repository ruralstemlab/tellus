import { Injectable } from '@angular/core';
import { onAuthStateChanged } from 'firebase/auth';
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
import {
  AttemptQueueOperation,
  StudentExperienceAttemptQueueService
} from './student-experience-attempt-queue.service';

const ATTEMPTS_COLLECTION = 'experienceAttempts';
const COUNTERS_COLLECTION = 'experienceAttemptCounters';

@Injectable({ providedIn: 'root' })
export class StudentExperienceAttemptService {
  constructor(
    private readonly cache: StudentExperienceAttemptCacheService,
    private readonly queue: StudentExperienceAttemptQueueService
  ) {
    if (typeof window !== 'undefined') {
      const syncIfReady = () => {
        if (auth.currentUser && navigator.onLine) {
          void this.flushPendingQueue().catch((error: unknown) => {
            console.error('No fue posible sincronizar la cola de experiencias:', error);
          });
        }
      };
      window.addEventListener('online', syncIfReady);
      onAuthStateChanged(auth, syncIfReady);
    }
  }

  /** Crea un intento online con ID estable para permitir reintentos idempotentes. */
  async create(
    input: CreateStudentExperienceAttemptInput
  ): Promise<StudentExperienceAttemptWithId> {
    const studentId = this.requireAuthenticatedUid();
    this.validateCreateInput(input);
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      const operation = await this.enqueueCreate(input);
      const draft = await this.cache.read(studentId, input.experienceId.trim(), operation.attemptId);
      if (!draft) throw new Error('El borrador offline no pudo recuperarse desde IndexedDB.');
      return draft;
    }
    const attemptId = doc(collection(db, ATTEMPTS_COLLECTION)).id;
    try {
      return await this.persistCreate(studentId, attemptId, input);
    } catch (error) {
      if (!this.isConnectivityError(error)) throw error;
      const operation = await this.queue.enqueueCreate(studentId, input, attemptId);
      const now = Timestamp.now();
      const draft: StudentExperienceAttemptWithId = {
        studentId, experienceId: input.experienceId.trim(), packageVersion: input.packageVersion.trim(),
        attemptNumber: 0, status: 'in_progress',
        ...(input.academicContext ? { academicContext: input.academicContext } : {}),
        missions: [], laboratories: [],
        progress: { completedMissions: 0, totalMissions: 0, completedLaboratories: 0, totalLaboratories: 0, percentage: 0 },
        evidences: [], startedAt: now, updatedAt: now, schemaVersion: 1,
        attemptId: operation.attemptId, localOnly: true
      };
      await this.cache.save(draft);
      return draft;
    }
  }

  /**
   * Registra una creación local sin conexión. El attemptId queda reservado
   * localmente y se conserva al sincronizar; attemptNumber se asigna en Firestore.
   */
  async enqueueCreate(input: CreateStudentExperienceAttemptInput): Promise<AttemptQueueOperation> {
    const studentId = this.requireAuthenticatedUid();
    this.validateCreateInput(input);
    const operation = await this.queue.enqueueCreate(studentId, input);
    const now = Timestamp.now();
    const draft: StudentExperienceAttemptWithId = {
      studentId,
      experienceId: input.experienceId.trim(),
      packageVersion: input.packageVersion.trim(),
      attemptNumber: 0,
      status: 'in_progress',
      ...(input.academicContext ? { academicContext: input.academicContext } : {}),
      missions: [],
      laboratories: [],
      progress: { completedMissions: 0, totalMissions: 0, completedLaboratories: 0, totalLaboratories: 0, percentage: 0 },
      evidences: [],
      startedAt: now,
      updatedAt: now,
      schemaVersion: 1,
      attemptId: operation.attemptId,
      localOnly: true
    };
    await this.cache.save(draft);
    return operation;
  }

  /** Registra una actualización local para sincronizarla en orden más adelante. */
  async enqueueUpdate(
    experienceId: string,
    attemptId: string,
    changes: UpdateStudentExperienceAttemptInput
  ): Promise<AttemptQueueOperation> {
    const studentId = this.requireAuthenticatedUid();
    this.validateUpdateInput(changes);
    if (!experienceId.trim() || !attemptId.trim()) {
      throw new Error('La experiencia y el intento son obligatorios.');
    }
    const operation = await this.queue.enqueueUpdate(studentId, experienceId, attemptId, changes);
    const cached = await this.cache.read(studentId, experienceId, attemptId);
    if (cached) {
      await this.cache.save({
        ...cached,
        ...changes,
        updatedAt: Timestamp.now()
      });
    }
    return operation;
  }

  /** Devuelve la cola de la cuenta actualmente autenticada. */
  getQueue(): Promise<AttemptQueueOperation[]> {
    return this.queue.list(this.requireAuthenticatedUid());
  }

  /** Convierte operaciones con error en pendientes para permitir un nuevo intento. */
  retryFailedQueueOperations(): Promise<number> {
    return this.queue.retryErrors(this.requireAuthenticatedUid());
  }

  /**
   * Sincroniza secuencialmente las operaciones pendientes de la cuenta actual.
   * No elimina registros: los marca como synced para conservar trazabilidad.
   */
  async flushPendingQueue(): Promise<{ synced: number; failed: number; remaining: number }> {
    const studentId = this.requireAuthenticatedUid();
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return {
        synced: 0,
        failed: 0,
        remaining: (await this.queue.list(studentId)).filter((item) => item.status !== 'synced').length
      };
    }

    let synced = 0;
    let failed = 0;
    const pending = (await this.queue.list(studentId))
      .filter((item) => item.status === 'pending')
      .sort((a, b) => a.createdAt - b.createdAt);

    for (const operation of pending) {
      // Impide continuar si durante la sincronización se cambió la cuenta.
      if (this.requireAuthenticatedUid() !== studentId) {
        throw new Error('La cuenta cambió durante la sincronización. Se detuvo la cola.');
      }

      try {
        await this.applyQueuedOperation(operation, studentId);
        await this.queue.setStatus(studentId, operation.operationId, 'synced');
        synced++;
      } catch (error) {
        const message = this.errorMessage(error);
        await this.queue.setStatus(studentId, operation.operationId, 'error', message);
        failed++;
        // Mantener el orden: no aplicar operaciones posteriores sobre una anterior fallida.
        break;
      }
    }

    const remaining = (await this.queue.list(studentId))
      .filter((item) => item.status !== 'synced').length;
    return { synced, failed, remaining };
  }

  /** Lee desde Firestore; solo usa caché propia si la lectura falla por conectividad. */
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
      if (code === 'unavailable' || code === 'deadline-exceeded' || (typeof navigator !== 'undefined' && !navigator.onLine)) {
        const cached = await this.cache.read(studentId, experienceId, attemptId);
        if (cached && cached.studentId === studentId && cached.experienceId === experienceId) {
          return cached;
        }
      }
      throw error;
    }

    if (!snapshot.exists()) return this.cache.read(studentId, experienceId, attemptId);
    const data = snapshot.data() as StudentExperienceAttempt;
    if (data.studentId !== studentId || data.experienceId !== experienceId) {
      throw new Error('El intento solicitado no pertenece a la cuenta autenticada.');
    }

    const result = { ...data, attemptId: snapshot.id };
    await this.cache.save(result);
    return result;
  }

  async listByExperience(experienceId: string): Promise<StudentExperienceAttemptWithId[]> {
    const studentId = this.requireAuthenticatedUid();
    if (!experienceId.trim()) throw new Error('La experiencia es obligatoria.');

    const attemptsQuery = query(
      collection(db, ATTEMPTS_COLLECTION),
      where('studentId', '==', studentId),
      where('experienceId', '==', experienceId),
      orderBy('startedAt', 'desc'),
      limit(100)
    );

    let attempts: StudentExperienceAttemptWithId[] = [];
    try {
      const snapshot = await getDocs(attemptsQuery);
      attempts = snapshot.docs.map((item) => ({
        ...(item.data() as StudentExperienceAttempt),
        attemptId: item.id
      }));
      for (const attempt of attempts) await this.cache.save(attempt);
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code !== 'unavailable' && code !== 'deadline-exceeded' &&
          !(typeof navigator !== 'undefined' && !navigator.onLine)) throw error;
    }

    const local = await this.cache.listByExperience(studentId, experienceId);
    const byId = new Map<string, StudentExperienceAttemptWithId>();
    [...attempts, ...local].forEach((attempt) => byId.set(attempt.attemptId, attempt));
    return [...byId.values()].sort((a, b) => b.startedAt.toMillis() - a.startedAt.toMillis());
  }

  async update(
    experienceId: string,
    attemptId: string,
    changes: UpdateStudentExperienceAttemptInput
  ): Promise<StudentExperienceAttemptWithId> {
    const studentId = this.requireAuthenticatedUid();
    this.validateUpdateInput(changes);
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      await this.enqueueUpdate(experienceId, attemptId, changes);
      const cached = await this.cache.read(studentId, experienceId, attemptId);
      if (!cached) throw new Error('No existe un expediente local para actualizar.');
      return cached;
    }
    try {
      return await this.persistUpdate(studentId, experienceId, attemptId, changes);
    } catch (error) {
      if (!this.isConnectivityError(error)) throw error;
      await this.enqueueUpdate(experienceId, attemptId, changes);
      const cached = await this.cache.read(studentId, experienceId, attemptId);
      if (!cached) throw new Error('No existe un expediente local para conservar la actualización offline.');
      return cached;
    }
  }

  private async applyQueuedOperation(
    operation: AttemptQueueOperation,
    expectedUid: string
  ): Promise<void> {
    if (operation.studentId !== expectedUid) {
      throw new Error('La operación pertenece a otra cuenta.');
    }

    if (operation.kind === 'create') {
      this.validateCreateInput(operation.input);
      await this.persistCreate(expectedUid, operation.attemptId, operation.input);
      return;
    }

    this.validateUpdateInput(operation.changes);
    await this.persistUpdate(
      expectedUid,
      operation.experienceId,
      operation.attemptId,
      operation.changes
    );
  }

  private async persistCreate(
    studentId: string,
    attemptId: string,
    input: CreateStudentExperienceAttemptInput
  ): Promise<StudentExperienceAttemptWithId> {
    const attemptRef = doc(db, ATTEMPTS_COLLECTION, attemptId);
    const counterRef = doc(
      db,
      'users',
      studentId,
      COUNTERS_COLLECTION,
      this.safeDocumentId(input.experienceId)
    );

    const created = await runTransaction(db, async (transaction) => {
      const existing = await transaction.get(attemptRef);
      if (existing.exists()) {
        const data = existing.data() as StudentExperienceAttempt;
        if (data.studentId !== studentId || data.experienceId !== input.experienceId.trim()) {
          throw new Error('El ID reservado ya pertenece a otro expediente.');
        }
        return { ...data, attemptId };
      }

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
      return { ...attempt, attemptId };
    });

    await this.cache.save(created);
    return created;
  }

  private async persistUpdate(
    studentId: string,
    experienceId: string,
    attemptId: string,
    changes: UpdateStudentExperienceAttemptInput
  ): Promise<StudentExperienceAttemptWithId> {
    const attemptRef = doc(db, ATTEMPTS_COLLECTION, attemptId);
    const updated = await runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(attemptRef);
      if (!snapshot.exists()) throw new Error('El intento no existe.');

      const current = snapshot.data() as StudentExperienceAttempt;
      if (current.studentId !== studentId || current.experienceId !== experienceId) {
        throw new Error('No tienes autorización para modificar este intento.');
      }

      const safeChanges = { ...changes };
      const updatePayload = { ...safeChanges, updatedAt: Timestamp.now() };
      transaction.set(attemptRef, updatePayload, { merge: true });
      return { ...current, ...updatePayload, attemptId };
    });

    await this.cache.save(updated);
    return updated;
  }

  private requireAuthenticatedUid(): string {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Debes iniciar sesión antes de acceder a tus experiencias.');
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
      'status', 'diagnostic', 'missions', 'laboratories', 'finalAssessment',
      'progress', 'evidences', 'completedAt', 'submittedAt'
    ]);
    if (Object.keys(changes).some((key) => !allowedFields.has(key))) {
      throw new Error('La actualización contiene campos no permitidos.');
    }
  }

  private safeDocumentId(value: string): string {
    return encodeURIComponent(value.trim());
  }

  private isConnectivityError(error: unknown): boolean {
    const code = (error as { code?: string })?.code;
    return code === 'unavailable' || code === 'deadline-exceeded' ||
      code === 'network-request-failed' ||
      (typeof navigator !== 'undefined' && !navigator.onLine);
  }

  private errorMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    return 'Error desconocido al sincronizar la operación.';
  }
}
