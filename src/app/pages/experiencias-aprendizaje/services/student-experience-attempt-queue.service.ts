import { Injectable } from '@angular/core';
import { collection, doc, Timestamp } from 'firebase/firestore';

import { db } from '../../../../environments/firebase.config';
import {
  CreateStudentExperienceAttemptInput,
  UpdateStudentExperienceAttemptInput
} from '../models';
import { StudentExperienceIndexedDbService } from './student-experience-indexed-db.service';

export type AttemptQueueStatus = 'pending' | 'synced' | 'error';

interface AttemptQueueBase {
  operationId: string;
  studentId: string;
  experienceId: string;
  attemptId: string;
  createdAt: number;
  status: AttemptQueueStatus;
  lastError?: string;
}

export interface CreateAttemptQueueOperation extends AttemptQueueBase {
  kind: 'create';
  input: CreateStudentExperienceAttemptInput;
}

export interface UpdateAttemptQueueOperation extends AttemptQueueBase {
  kind: 'update';
  changes: UpdateStudentExperienceAttemptInput;
}

export type AttemptQueueOperation = CreateAttemptQueueOperation | UpdateAttemptQueueOperation;

/** Cola durable en IndexedDB, particionada por UID autenticado. */
@Injectable({ providedIn: 'root' })
export class StudentExperienceAttemptQueueService {
  constructor(private readonly database: StudentExperienceIndexedDbService) {}

  async enqueueCreate(studentId: string, input: CreateStudentExperienceAttemptInput, reservedAttemptId?: string): Promise<CreateAttemptQueueOperation> {
    const operation: CreateAttemptQueueOperation = {
      operationId: doc(collection(db, 'experienceAttemptQueueIds')).id,
      studentId,
      experienceId: input.experienceId.trim(),
      attemptId: reservedAttemptId ?? doc(collection(db, 'experienceAttempts')).id,
      createdAt: Date.now(),
      status: 'pending',
      kind: 'create',
      input: { ...input, experienceId: input.experienceId.trim(), packageVersion: input.packageVersion.trim() }
    };
    await this.append(operation);
    return operation;
  }

  async enqueueUpdate(studentId: string, experienceId: string, attemptId: string, changes: UpdateStudentExperienceAttemptInput): Promise<UpdateAttemptQueueOperation> {
    const operation: UpdateAttemptQueueOperation = {
      operationId: doc(collection(db, 'experienceAttemptQueueIds')).id,
      studentId, experienceId, attemptId, createdAt: Date.now(),
      status: 'pending', kind: 'update', changes
    };
    await this.append(operation);
    return operation;
  }

  async list(studentId: string): Promise<AttemptQueueOperation[]> {
    if (!studentId) throw new Error('No se puede acceder a una cola sin UID.');
    await this.migrateLegacyQueue(studentId);
    const records = await this.database.getAllByStudent<AttemptQueueOperation>('queue', studentId);
    if (records.some((item) => !item || item.studentId !== studentId)) {
      throw new Error('La cola contiene operaciones de una cuenta diferente.');
    }
    return records.map((item) => this.decode(item) as AttemptQueueOperation)
      .sort((a, b) => a.createdAt - b.createdAt);
  }

  async setStatus(studentId: string, operationId: string, status: AttemptQueueStatus, lastError?: string): Promise<void> {
    const operation = await this.database.get<AttemptQueueOperation>('queue', operationId);
    if (!operation || operation.studentId !== studentId) {
      throw new Error('No se encontró la operación en la cola de esta cuenta.');
    }
    const updated = { ...operation, status, ...(lastError ? { lastError } : {}) } as AttemptQueueOperation;
    if (!lastError) delete updated.lastError;
    await this.database.put('queue', this.encode(updated) as AttemptQueueOperation);
  }

  async retryErrors(studentId: string): Promise<number> {
    const operations = await this.list(studentId);
    const failed = operations.filter((item) => item.status === 'error');
    for (const operation of failed) {
      const { lastError: _lastError, ...rest } = operation;
      await this.database.put('queue', { ...rest, status: 'pending' } as AttemptQueueOperation);
    }
    return failed.length;
  }

  private async migrateLegacyQueue(studentId: string): Promise<void> {
    if (typeof localStorage === 'undefined') return;
    const legacyKey = `tellus.experience-attempt-queue.v1.${encodeURIComponent(studentId)}`;
    const raw = localStorage.getItem(legacyKey);
    if (!raw) return;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) throw new Error('La cola anterior tiene un formato inválido; se conserva sin modificar.');
    for (const item of parsed as AttemptQueueOperation[]) {
      if (!item || item.studentId !== studentId || !item.operationId) {
        throw new Error('La cola anterior contiene datos de otra cuenta; se conserva sin modificar.');
      }
      await this.database.put('queue', this.encode(item) as AttemptQueueOperation);
    }
    // Solo se elimina el origen cuando todas las operaciones fueron copiadas.
    localStorage.removeItem(legacyKey);
  }

  private async append(operation: AttemptQueueOperation): Promise<void> {
    const current = await this.list(operation.studentId);
    if (current.some((item) => item.operationId === operation.operationId)) return;
    await this.database.put('queue', this.encode(operation) as AttemptQueueOperation);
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
