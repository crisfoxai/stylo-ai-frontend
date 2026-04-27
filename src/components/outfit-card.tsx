'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Outfit } from '@/hooks/use-outfits';

export function OutfitCard({ outfit }: { outfit: Outfit }) {
  const previewItems = outfit.items?.slice(0, 4) ?? [];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="grid grid-cols-2 gap-0.5 bg-border">
        {previewItems.map((oi, i) => (
          <div key={i} className="relative aspect-square bg-muted">
            {oi.item?.imageProcessedUrl || oi.item?.imageUrl ? (
              <Image
                src={oi.item.imageProcessedUrl ?? oi.item.imageUrl}
                alt={`${oi.item.color} ${oi.item.type}`}
                fill
                sizes="(max-width: 640px) 25vw, 15vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                {oi.slot}
              </div>
            )}
          </div>
        ))}
        {previewItems.length < 4 &&
          Array.from({ length: 4 - previewItems.length }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square bg-muted" />
          ))}
      </div>

      <div className="flex items-center justify-between p-3">
        <div>
          <p className="text-sm font-medium capitalize">{outfit.occasion}</p>
          <p className="text-xs text-muted-foreground capitalize">{outfit.mood}</p>
        </div>
        {outfit.isFavorite && <Heart className="h-4 w-4 fill-primary text-primary" />}
      </div>
    </div>
  );
}
