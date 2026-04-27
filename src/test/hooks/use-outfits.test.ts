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

const mockOutfits = [
  { _id: 'o1', occasion: 'casual', mood: 'relaxed', items: [], createdAt: '2026-01-01' },
  { _id: 'o2', occasion: 'work', mood: 'focused', items: [], createdAt: '2026-01-02' },
];

describe('useOutfitsHistory', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
  });

  it('returns outfit history on success', async () => {
    const { apiGet } = await import('@/lib/api-client');
    vi.mocked(apiGet).mockResolvedValue(mockOutfits);

    const { useOutfitsHistory } = await import('@/hooks/use-outfits');
    const { result } = renderHook(() => useOutfitsHistory(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toEqual(mockOutfits);
    expect(apiGet).toHaveBeenCalledWith('/outfits/history');
  });

  it('returns error on API failure', async () => {
    const { apiGet } = await import('@/lib/api-client');
    vi.mocked(apiGet).mockRejectedValue(new Error('fail'));

    const { useOutfitsHistory } = await import('@/hooks/use-outfits');
    const { result } = renderHook(() => useOutfitsHistory(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeTruthy();
  });
});

describe('useOutfitsFavorites', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
  });

  it('returns favorite outfits on success', async () => {
    const { apiGet } = await import('@/lib/api-client');
    vi.mocked(apiGet).mockResolvedValue([mockOutfits[0]]);

    const { useOutfitsFavorites } = await import('@/hooks/use-outfits');
    const { result } = renderHook(() => useOutfitsFavorites(), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toHaveLength(1);
    expect(apiGet).toHaveBeenCalledWith('/outfits/favorites');
  });
});
