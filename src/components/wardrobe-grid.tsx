'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useWardrobeItems } from '@/hooks/use-wardrobe';
import { Loader2, Shirt } from 'lucide-react';

export function WardrobeGrid() {
  const { data: items, isLoading, error } = useWardrobeItems();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-24 text-center text-muted-foreground">
        <p>Error al cargar el guardarropa. Intentá de nuevo.</p>
      </div>
    );
  }

  if (!items?.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
        <Shirt className="h-12 w-12 text-muted-foreground/50" />
        <p className="text-muted-foreground">Todavía no tenés prendas guardadas.</p>
        <p className="text-sm text-muted-foreground">Agregá prendas desde la app móvil.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {items.map((item) => (
        <Link
          key={item._id}
          href={`/wardrobe/${item._id}`}
          className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-md"
        >
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={item.imageProcessedUrl ?? item.imageUrl}
              alt={`${item.color} ${item.type}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
          <div className="p-3">
            <p className="truncate text-sm font-medium capitalize">
              {item.color} {item.type}
            </p>
            <p className="truncate text-xs text-muted-foreground capitalize">{item.category}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
