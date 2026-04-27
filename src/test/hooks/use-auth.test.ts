import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';

const mockOnAuthStateChanged = vi.fn();
const mockSignOut = vi.fn();

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: (...args: any[]) => mockOnAuthStateChanged(...args),
  signOut: (...args: any[]) => mockSignOut(...args),
}));

vi.mock('@/lib/firebase-client', () => ({
  getAuthClient: () => ({}),
}));

// Import after mocks are set up
import('@/hooks/use-auth');

describe('useAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  function setupAuthCallback(user: any) {
    mockOnAuthStateChanged.mockImplementation((_auth: any, callback: Function) => {
      callback(user);
      return vi.fn();
    });
  }

  it('starts with loading=true and user=null before callback fires', async () => {
    let capturedCallback: Function | null = null;
    mockOnAuthStateChanged.mockImplementation((_auth: any, cb: Function) => {
      capturedCallback = cb;
      return vi.fn();
    });

    const { useAuth } = await import('@/hooks/use-auth');
    const { result } = renderHook(() => useAuth());

    expect(result.current.loading).toBe(true);
    expect(result.current.user).toBeNull();

    // Now fire the callback
    act(() => { capturedCallback!(null); });
    await waitFor(() => expect(result.current.loading).toBe(false));
  });

  it('sets user when Firebase auth callback fires with user', async () => {
    const fakeUser = {
      uid: 'abc',
      email: 'a@b.com',
      getIdToken: vi.fn().mockResolvedValue('tok'),
    };
    setupAuthCallback(fakeUser);

    const { useAuth } = await import('@/hooks/use-auth');
    const { result } = renderHook(() => useAuth());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.user).toEqual(fakeUser);
  });

  it('sets user=null when signed out (callback fires with null)', async () => {
    setupAuthCallback(null);

    const { useAuth } = await import('@/hooks/use-auth');
    const { result } = renderHook(() => useAuth());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.user).toBeNull();
  });

  it('getIdToken returns null when user is null', async () => {
    setupAuthCallback(null);

    const { useAuth } = await import('@/hooks/use-auth');
    const { result } = renderHook(() => useAuth());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.user).toBeNull();

    const token = await result.current.getIdToken();
    expect(token).toBeNull();
  });

  it('getIdToken returns token from authenticated user', async () => {
    const fakeUser = {
      uid: 'abc',
      email: 'a@b.com',
      getIdToken: vi.fn().mockResolvedValue('my-token'),
    };
    setupAuthCallback(fakeUser);

    const { useAuth } = await import('@/hooks/use-auth');
    const { result } = renderHook(() => useAuth());

    await waitFor(() => expect(result.current.loading).toBe(false));
    const token = await result.current.getIdToken();
    expect(token).toBe('my-token');
  });

  it('signOut calls firebase signOut', async () => {
    mockSignOut.mockResolvedValue(undefined);
    setupAuthCallback(null);

    const { useAuth } = await import('@/hooks/use-auth');
    const { result } = renderHook(() => useAuth());

    await waitFor(() => expect(result.current.loading).toBe(false));
    await act(async () => { await result.current.signOut(); });
    expect(mockSignOut).toHaveBeenCalledOnce();
  });

  it('unsubscribes from auth on unmount', async () => {
    const unsubscribe = vi.fn();
    mockOnAuthStateChanged.mockImplementation((_auth: any, cb: Function) => {
      cb(null);
      return unsubscribe;
    });

    const { useAuth } = await import('@/hooks/use-auth');
    const { unmount } = renderHook(() => useAuth());

    await waitFor(() => true);
    unmount();
    expect(unsubscribe).toHaveBeenCalledOnce();
  });
});
