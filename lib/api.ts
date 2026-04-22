import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.stylo.ai";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error: { statusCode: number; message: string } | null;
  meta: { page: number; limit: number; total: number; totalPages: number } | null;
}

async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.error?.message || error.message || "Request failed");
  }
  return res.json();
}

function getAuthHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

// Waitlist
export function useJoinWaitlist() {
  return useMutation({
    mutationFn: (email: string) =>
      apiFetch("/api/v1/waitlist", {
        method: "POST",
        body: JSON.stringify({ email }),
      }),
  });
}

// Wardrobe
export function useWardrobe(token: string) {
  return useQuery({
    queryKey: ["wardrobe"],
    queryFn: () =>
      apiFetch("/api/v1/garments", {
        headers: getAuthHeaders(token),
      }),
    enabled: !!token,
  });
}

// Recommendations
export function useRecommendations(token: string) {
  return useQuery({
    queryKey: ["recommendations"],
    queryFn: () =>
      apiFetch("/api/v1/outfits/recommendations", {
        headers: getAuthHeaders(token),
      }),
    enabled: !!token,
  });
}

// Favorites
export function useFavorites(token: string) {
  return useQuery({
    queryKey: ["favorites"],
    queryFn: () =>
      apiFetch("/api/v1/favorites", {
        headers: getAuthHeaders(token),
      }),
    enabled: !!token,
  });
}

export function useToggleFavorite(token: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (outfitId: string) =>
      apiFetch(`/api/v1/favorites/${outfitId}`, {
        method: "POST",
        headers: getAuthHeaders(token),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
}

// User profile
export function useUserProfile(token: string) {
  return useQuery({
    queryKey: ["user-profile"],
    queryFn: () =>
      apiFetch("/api/v1/users/me", {
        headers: getAuthHeaders(token),
      }),
    enabled: !!token,
  });
}

// Sync user profile with backend after signup/login
export async function syncUserProfile(token: string) {
  return apiFetch("/api/v1/user/profile", {
    method: "POST",
    headers: getAuthHeaders(token),
  });
}
