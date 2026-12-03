import { Injectable } from '@angular/core';

/**
 * Persistencia local Offline-First de Experiencias de Aprendizaje.
 * IndexedDB es almacenamiento de trabajo, no frontera de autorización:
 * toda operación remota debe validarse de nuevo con Firebase Rules.
 */
@Injectable({ providedIn: 'root' })
export class StudentExperienceIndexedDbService {
  private readonly databaseName = 'tellus-experiencias-offline';
  private readonly databaseVersion = 1;
  private databasePromise?: Promise<IDBDatabase>;

  private openDatabase(): Promise<IDBDatabase> {
    if (typeof indexedDB === 'undefined') {
      return Promise.reject(new Error('IndexedDB no está disponible en este navegador.'));
    }
    if (!this.databasePromise) {
      this.databasePromise = new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(this.databaseName, this.databaseVersion);
        request.onupgradeneeded = () => {
          const database = request.result;
          if (!database.objectStoreNames.contains('attempts')) {
            const store = database.createObjectStore('attempts', { keyPath: 'key' });
            store.createIndex('studentId', 'studentId', { unique: false });
            store.createIndex('experienceKey', 'experienceKey', { unique: false });
          }
          if (!database.objectStoreNames.contains('queue')) {
            const store = database.createObjectStore('queue', { keyPath: 'operationId' });
            store.createIndex('studentId', 'studentId', { unique: false });
            store.createIndex('studentCreatedAt', ['studentId', 'createdAt'], { unique: false });
          }
        };
        request.onsuccess = () => {
          const database = request.result;
          database.onversionchange = () => database.close();
          resolve(database);
        };
        request.onerror = () => reject(request.error ?? new Error('No se pudo abrir IndexedDB.'));
        request.onblocked = () => reject(new Error('La actualización de IndexedDB está bloqueada por otra pestaña.'));
      }).catch((error: unknown) => {
        // Permite reintentar si IndexedDB estaba bloqueada o falló temporalmente.
        this.databasePromise = undefined;
        throw error;
      });
    }
    const databasePromise = this.databasePromise;
    if (!databasePromise) {
      return Promise.reject(new Error('No se pudo inicializar la conexión con IndexedDB.'));
    }
    return databasePromise;
  }

  async put<T extends { key: string }>(storeName: 'attempts', value: T): Promise<void>;
  async put<T extends { operationId: string }>(storeName: 'queue', value: T): Promise<void>;
  async put(storeName: 'attempts' | 'queue', value: { key?: string; operationId?: string }): Promise<void> {
    const database = await this.openDatabase();
    const transaction = database.transaction(storeName, 'readwrite');
    transaction.objectStore(storeName).put(value);
    await this.transactionDone(transaction);
  }

  async get<T>(storeName: 'attempts' | 'queue', key: IDBValidKey): Promise<T | undefined> {
    const database = await this.openDatabase();
    return this.request<T | undefined>(database.transaction(storeName, 'readonly').objectStore(storeName).get(key));
  }

  async getAllByStudent<T>(storeName: 'attempts' | 'queue', studentId: string): Promise<T[]> {
    const database = await this.openDatabase();
    const store = database.transaction(storeName, 'readonly').objectStore(storeName);
    return this.request<T[]>(store.index('studentId').getAll(IDBKeyRange.only(studentId)));
  }

  async delete(storeName: 'attempts' | 'queue', key: IDBValidKey): Promise<void> {
    const database = await this.openDatabase();
    const transaction = database.transaction(storeName, 'readwrite');
    transaction.objectStore(storeName).delete(key);
    await this.transactionDone(transaction);
  }

  private transactionDone(transaction: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('La transacción IndexedDB falló.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('La transacción IndexedDB fue cancelada.'));
    });
  }

  private request<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error('Error de lectura/escritura IndexedDB.'));
    });
  }
}
