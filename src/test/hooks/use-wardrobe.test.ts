import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

vi.mock('@/lib/api-client', () => ({
  apiGet: vi.fn(),
}));

function createWrapper() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: qc }, children);
}

describe('useWardrobeItems', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
  });

  it('returns wardrobe items on success', async () => {
    const { apiGet } = await import('@/lib/api-client');
    const mockItems = [
      { _id: '1', type: 'shirt', color: 'blue', category: 'tops', tags: [], archived: false, imageUrl: '/img.jpg', createdAt: '' },
    ];
    vi.mocked(apiGet).mockResolvedValue(mockItems);

    const { useWardrobeItems } = await import('@/hooks/use-wardrobe');
    const { result } = renderHook(() => useWardrobeItems(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toEqual(mockItems);
    expect(result.current.error).toBeNull();
  });

  it('returns error on API failure', async () => {
    const { apiGet } = await import('@/lib/api-client');
    vi.mocked(apiGet).mockRejectedValue(new Error('Network error'));

    const { useWardrobeItems } = await import('@/hooks/use-wardrobe');
    const { result } = renderHook(() => useWardrobeItems(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeTruthy();
  });
});

describe('useWardrobeItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
  });

  it('returns single item on success', async () => {
    const { apiGet } = await import('@/lib/api-client');
    const mockItem = { _id: 'abc', type: 'pants', color: 'black', category: 'bottoms', tags: [], archived: false, imageUrl: '/img.jpg', createdAt: '' };
    vi.mocked(apiGet).mockResolvedValue(mockItem);

    const { useWardrobeItem } = await import('@/hooks/use-wardrobe');
    const { result } = renderHook(() => useWardrobeItem('abc'), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toEqual(mockItem);
  });

  it('is disabled when id is empty', async () => {
    const { apiGet } = await import('@/lib/api-client');

    const { useWardrobeItem } = await import('@/hooks/use-wardrobe');
    const { result } = renderHook(() => useWardrobeItem(''), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(apiGet).not.toHaveBeenCalled();
  });
});
