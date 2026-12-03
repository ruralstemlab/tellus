import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';

import { AuthService } from './auth.service';

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn().mockReturnValue({})
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn().mockReturnValue({}),
  onAuthStateChanged: vi.fn((_auth: unknown, callback: (user: null) => void) => {
    callback(null);
    return vi.fn();
  }),
  createUserWithEmailAndPassword: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
  sendPasswordResetEmail: vi.fn(),
  updateProfile: vi.fn()
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn().mockReturnValue({}),
  doc: vi.fn(),
  setDoc: vi.fn(),
  serverTimestamp: vi.fn()
}));

vi.mock('firebase/storage', () => ({
  getStorage: vi.fn().mockReturnValue({})
}));

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: Router, useValue: {} }
      ]
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should expose the restored unauthenticated state', () => {
    let user: unknown = 'not-initialized';
    let ready = false;

    service.user$.subscribe((value) => user = value);
    service.authReady$.subscribe((value) => ready = value);

    expect(user).toBeNull();
    expect(ready).toBe(true);
  });
});
