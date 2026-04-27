import { vi } from 'vitest';

export const mockUser = {
  uid: 'test-uid-123',
  email: 'test@example.com',
  displayName: 'Test User',
  photoURL: null,
  getIdToken: vi.fn().mockResolvedValue('mock-id-token'),
};

export const mockAuth = {
  currentUser: mockUser,
  onAuthStateChanged: vi.fn(),
};

vi.mock('@/lib/firebase-client', () => ({
  getAuthClient: () => mockAuth,
}));

vi.mock('firebase/auth', async (importOriginal) => {
  const actual = await importOriginal<typeof import('firebase/auth')>();
  return {
    ...actual,
    onAuthStateChanged: vi.fn((auth, callback) => {
      callback(mockUser);
      return vi.fn();
    }),
    signOut: vi.fn().mockResolvedValue(undefined),
    signInWithPopup: vi.fn().mockResolvedValue({ user: mockUser }),
    signInWithEmailAndPassword: vi.fn().mockResolvedValue({ user: mockUser }),
    GoogleAuthProvider: vi.fn().mockImplementation(() => ({})),
  };
});
