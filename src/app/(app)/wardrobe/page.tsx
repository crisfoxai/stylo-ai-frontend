export const dynamic = 'force-dynamic';

import { WardrobeGrid } from '@/components/wardrobe-grid';

export default function WardrobePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-display mb-6 text-2xl font-bold">Mi guardarropa</h1>
      <WardrobeGrid />
    </div>
  );
}
