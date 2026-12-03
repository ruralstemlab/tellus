import { Injectable } from '@angular/core';
import { collection, doc } from 'firebase/firestore';

import { db } from '../../../../environments/firebase.config';
import {
  CreateStudentExperienceAttemptInput,
  UpdateStudentExperienceAttemptInput
} from '../models';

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

export type AttemptQueueOperation =
  | CreateAttemptQueueOperation
  | UpdateAttemptQueueOperation;

/**
 * Cola local durable y particionada por UID. No sincroniza ni cambia de cuenta:
 * únicamente almacena operaciones y su estado.
 */
@Injectable({ providedIn: 'root' })
export class StudentExperienceAttemptQueueService {
  private readonly prefix = 'tellus.experience-attempt-queue.v1';

  enqueueCreate(
    studentId: string,
    input: CreateStudentExperienceAttemptInput
  ): CreateAttemptQueueOperation {
    const operation: CreateAttemptQueueOperation = {
      operationId: doc(collection(db, 'experienceAttemptQueueIds')).id,
      studentId,
      experienceId: input.experienceId.trim(),
      attemptId: doc(collection(db, 'experienceAttempts')).id,
      createdAt: Date.now(),
      status: 'pending',
      kind: 'create',
      input: {
        ...input,
        experienceId: input.experienceId.trim(),
        packageVersion: input.packageVersion.trim()
      }
    };

    this.append(studentId, operation);
    return operation;
  }

  enqueueUpdate(
    studentId: string,
    experienceId: string,
    attemptId: string,
    changes: UpdateStudentExperienceAttemptInput
  ): UpdateAttemptQueueOperation {
    const operation: UpdateAttemptQueueOperation = {
      operationId: doc(collection(db, 'experienceAttemptQueueIds')).id,
      studentId,
      experienceId,
      attemptId,
      createdAt: Date.now(),
      status: 'pending',
      kind: 'update',
      changes
    };

    this.append(studentId, operation);
    return operation;
  }

  list(studentId: string): AttemptQueueOperation[] {
    this.assertBrowserStorage();
    const raw = window.localStorage.getItem(this.key(studentId));
    if (!raw) return [];

    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      throw new Error('La cola local tiene un formato inválido y no se modificará.');
    }

    return parsed as AttemptQueueOperation[];
  }

  setStatus(
    studentId: string,
    operationId: string,
    status: AttemptQueueStatus,
    lastError?: string
  ): void {
    const operations = this.list(studentId);
    const index = operations.findIndex((item) => item.operationId === operationId);
    if (index < 0) throw new Error('No se encontró la operación en la cola local.');

    operations[index] = {
      ...operations[index],
      status,
      ...(lastError ? { lastError } : {})
    } as AttemptQueueOperation;

    if (!lastError) delete operations[index].lastError;
    this.write(studentId, operations);
  }

  retryErrors(studentId: string): number {
    const operations = this.list(studentId);
    let changed = 0;

    const retried = operations.map((operation) => {
      if (operation.status !== 'error') return operation;
      changed++;
      const { lastError: _lastError, ...rest } = operation;
      return { ...rest, status: 'pending' as const };
    });

    if (changed) this.write(studentId, retried);
    return changed;
  }

  private append(studentId: string, operation: AttemptQueueOperation): void {
    const operations = this.list(studentId);
    operations.push(operation);
    this.write(studentId, operations);
  }

  private write(studentId: string, operations: AttemptQueueOperation[]): void {
    this.assertBrowserStorage();
    window.localStorage.setItem(this.key(studentId), JSON.stringify(operations));
  }

  private key(studentId: string): string {
    if (!studentId) throw new Error('No se puede acceder a una cola sin UID.');
    return `${this.prefix}.${encodeURIComponent(studentId)}`;
  }

  private assertBrowserStorage(): void {
    if (typeof window === 'undefined' || !window.localStorage) {
      throw new Error('La cola offline requiere almacenamiento local del navegador.');
    }
  }
}
