'use client';

export const dynamic = 'force-dynamic';

import Image from 'next/image';
import Link from 'next/link';
import { useWardrobeItem } from '@/hooks/use-wardrobe';
import { Loader2, ArrowLeft } from 'lucide-react';

export default function WardrobeItemPage({ params }: { params: { id: string } }) {
  const { data: item, isLoading, error } = useWardrobeItem(params.id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
        Prenda no encontrada.
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <Link href="/wardrobe" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Volver al guardarropa
      </Link>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
          <Image
            src={item.imageProcessedUrl ?? item.imageUrl}
            alt={`${item.color} ${item.type}`}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-4">
          <div>
            <h1 className="font-display text-2xl font-bold capitalize">
              {item.color} {item.type}
            </h1>
            <p className="text-muted-foreground capitalize">{item.category}</p>
          </div>

          <dl className="space-y-2 text-sm">
            {item.brand && (
              <div className="flex gap-2">
                <dt className="w-24 text-muted-foreground">Marca</dt>
                <dd className="font-medium">{item.brand}</dd>
              </div>
            )}
            {item.material && (
              <div className="flex gap-2">
                <dt className="w-24 text-muted-foreground">Material</dt>
                <dd className="font-medium capitalize">{item.material}</dd>
              </div>
            )}
          </dl>

          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
