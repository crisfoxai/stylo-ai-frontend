'use client';

import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api-client';

export interface OutfitItem {
  outfitId: string;
  wardrobeItemId: string;
  slot: string;
  item?: {
    _id: string;
    imageProcessedUrl?: string;
    imageUrl: string;
    type: string;
    color: string;
  };
}

export interface Outfit {
  _id: string;
  occasion: string;
  mood: string;
  items: OutfitItem[];
  createdAt: string;
  isFavorite?: boolean;
}

export function useOutfitsHistory() {
  return useQuery<Outfit[]>({
    queryKey: ['outfits', 'history'],
    queryFn: () => apiGet('/outfits/history'),
  });
}

export function useOutfitsFavorites() {
  return useQuery<Outfit[]>({
    queryKey: ['outfits', 'favorites'],
    queryFn: () => apiGet('/outfits/favorites'),
  });
}
