'use client';

export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { useOutfitsHistory } from '@/hooks/use-outfits';
import { OutfitCard } from '@/components/outfit-card';
import { Loader2, BookOpen } from 'lucide-react';

export default function OutfitsHistoryPage() {
  const { data: outfits, isLoading, error } = useOutfitsHistory();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Historial de outfits</h1>
        <Link
          href="/outfits/favorites"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Ver favoritos →
        </Link>
      </div>

      {isLoading && (
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {error && (
        <p className="py-24 text-center text-muted-foreground">
          Error al cargar los outfits.
        </p>
      )}

      {!isLoading && !error && !outfits?.length && (
        <div className="flex flex-col items-center gap-3 py-24 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground/50" />
          <p className="text-muted-foreground">No hay outfits en el historial todavía.</p>
          <p className="text-sm text-muted-foreground">Generá outfits desde la app móvil.</p>
        </div>
      )}

      {outfits && outfits.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {outfits.map((outfit) => (
            <OutfitCard key={outfit._id} outfit={outfit} />
          ))}
        </div>
      )}
    </div>
  );
}
