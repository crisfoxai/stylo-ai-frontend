import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Must mock before importing api
vi.stubGlobal(
  "fetch",
  vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ success: true, data: {}, error: null, meta: null }),
    })
  )
);

import {
  useJoinWaitlist,
  useWardrobe,
  useRecommendations,
  useFavorites,
  useToggleFavorite,
  useUserProfile,
} from "@/lib/api";

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return function Wrapper({ children }: { children: ReactNode }) {
    return createElement(QueryClientProvider, { client: queryClient }, children);
  };
}

describe("API hooks", () => {
  beforeEach(() => {
    vi.mocked(fetch).mockClear();
  });

  it("useJoinWaitlist calls POST /api/v1/waitlist", async () => {
    const { result } = renderHook(() => useJoinWaitlist(), { wrapper: createWrapper() });
    result.current.mutate("test@email.com");
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toContain("/api/v1/waitlist");
    expect(options?.method).toBe("POST");
  });

  it("useWardrobe calls GET /api/v1/garments with auth", async () => {
    const { result } = renderHook(() => useWardrobe("test-token"), { wrapper: createWrapper() });
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toContain("/api/v1/garments");
    expect((options?.headers as Record<string, string>)?.Authorization).toBe("Bearer test-token");
  });

  it("useRecommendations calls GET /api/v1/outfits/recommendations", async () => {
    const { result } = renderHook(() => useRecommendations("test-token"), { wrapper: createWrapper() });
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    const [url] = vi.mocked(fetch).mock.calls[0];
    expect(url).toContain("/api/v1/outfits/recommendations");
  });

  it("useFavorites calls GET /api/v1/favorites", async () => {
    const { result } = renderHook(() => useFavorites("test-token"), { wrapper: createWrapper() });
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    const [url] = vi.mocked(fetch).mock.calls[0];
    expect(url).toContain("/api/v1/favorites");
  });

  it("useToggleFavorite calls POST /api/v1/favorites/:id", async () => {
    const { result } = renderHook(() => useToggleFavorite("test-token"), { wrapper: createWrapper() });
    result.current.mutate("outfit-123");
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toContain("/api/v1/favorites/outfit-123");
    expect(options?.method).toBe("POST");
  });

  it("useUserProfile calls GET /api/v1/users/me", async () => {
    const { result } = renderHook(() => useUserProfile("test-token"), { wrapper: createWrapper() });
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    const [url] = vi.mocked(fetch).mock.calls[0];
    expect(url).toContain("/api/v1/users/me");
  });

  it("does not fetch when token is empty", () => {
    renderHook(() => useWardrobe(""), { wrapper: createWrapper() });
    expect(fetch).not.toHaveBeenCalled();
  });

  it("handles fetch failure", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ message: "Unauthorized" }),
    } as Response);

    const { result } = renderHook(() => useJoinWaitlist(), { wrapper: createWrapper() });
    result.current.mutate("test@email.com");
    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
