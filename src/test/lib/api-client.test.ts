import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockGetIdToken = vi.fn();
const mockGetIdTokenForced = vi.fn();

vi.mock('@/lib/firebase-client', () => ({
  getAuthClient: () => ({
    currentUser: {
      getIdToken: (force?: boolean) =>
        force ? mockGetIdTokenForced() : mockGetIdToken(),
    },
  }),
}));

describe('api-client', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetIdToken.mockResolvedValue('test-token');
    mockGetIdTokenForced.mockResolvedValue('fresh-token');
  });

  describe('apiGet', () => {
    it('makes GET request with Authorization header', async () => {
      const mockResponse = { data: 'test' };
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(mockResponse),
      } as any);

      const { apiGet } = await import('@/lib/api-client');
      const result = await apiGet('/test');

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/test'),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-token',
          }),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('throws on non-ok response', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        json: vi.fn().mockResolvedValue({}),
      } as any);

      const { apiGet } = await import('@/lib/api-client');
      await expect(apiGet('/not-found')).rejects.toThrow('API error 404');
    });

    it('retries with fresh token on 401', async () => {
      global.fetch = vi.fn()
        .mockResolvedValueOnce({
          ok: false,
          status: 401,
          json: vi.fn().mockResolvedValue({}),
        } as any)
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          json: vi.fn().mockResolvedValue({ ok: true }),
        } as any);

      const { apiGet } = await import('@/lib/api-client');
      const result = await apiGet('/protected');

      expect(fetch).toHaveBeenCalledTimes(2);
      expect(result).toEqual({ ok: true });
    });
  });

  describe('apiPatch', () => {
    it('makes PATCH request with body', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue({ updated: true }),
      } as any);

      const { apiPatch } = await import('@/lib/api-client');
      const result = await apiPatch('/users/me', { displayName: 'New Name' });

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/users/me'),
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ displayName: 'New Name' }),
        })
      );
      expect(result).toEqual({ updated: true });
    });
  });

  describe('apiPut', () => {
    it('makes PUT request with body', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue({ saved: true }),
      } as any);

      const { apiPut } = await import('@/lib/api-client');
      const result = await apiPut('/users/me/style-profile', { preferredStyles: ['casual'] });

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/users/me/style-profile'),
        expect.objectContaining({ method: 'PUT' })
      );
      expect(result).toEqual({ saved: true });
    });
  });

  it('throws when no authenticated user', async () => {
    vi.resetModules();
    vi.doMock('@/lib/firebase-client', () => ({
      getAuthClient: () => ({ currentUser: null }),
    }));

    const { apiGet } = await import('@/lib/api-client');
    await expect(apiGet('/anything')).rejects.toThrow('Not authenticated');
  });
});
