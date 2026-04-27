'use client';

import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api-client';

export interface WardrobeItem {
  _id: string;
  imageUrl: string;
  imageProcessedUrl?: string;
  type: string;
  category: string;
  color: string;
  material?: string;
  brand?: string;
  tags: string[];
  archived: boolean;
  createdAt: string;
}

export function useWardrobeItems() {
  return useQuery<WardrobeItem[]>({
    queryKey: ['wardrobe', 'items'],
    queryFn: () => apiGet('/wardrobe/items'),
  });
}

export function useWardrobeItem(id: string) {
  return useQuery<WardrobeItem>({
    queryKey: ['wardrobe', 'items', id],
    queryFn: () => apiGet(`/wardrobe/items/${id}`),
    enabled: !!id,
  });
}
