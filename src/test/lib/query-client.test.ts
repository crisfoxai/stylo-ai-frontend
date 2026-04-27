import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('makeQueryClient', () => {
  it('creates a QueryClient instance', async () => {
    const { makeQueryClient } = await import('@/lib/query-client');
    const qc = makeQueryClient();
    expect(qc).toBeDefined();
    expect(typeof qc.getQueryData).toBe('function');
  });

  it('sets staleTime to 60s', async () => {
    const { makeQueryClient } = await import('@/lib/query-client');
    const qc = makeQueryClient();
    const defaults = qc.getDefaultOptions();
    expect(defaults.queries?.staleTime).toBe(60 * 1000);
  });
});

describe('getQueryClient', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('returns a QueryClient in server context', async () => {
    Object.defineProperty(global, 'window', { value: undefined, configurable: true });
    const { getQueryClient } = await import('@/lib/query-client');
    const qc = getQueryClient();
    expect(qc).toBeDefined();
  });

  it('returns a singleton in browser context', async () => {
    Object.defineProperty(global, 'window', { value: {}, configurable: true, writable: true });
    const { getQueryClient } = await import('@/lib/query-client');
    const qc1 = getQueryClient();
    const qc2 = getQueryClient();
    expect(qc1).toBe(qc2);
  });

  afterEach(() => {
    Object.defineProperty(global, 'window', { value: undefined, configurable: true });
  });
});
