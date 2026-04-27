export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { StyleQuizForm } from '@/components/style-quiz-form';

export default function StyleProfilePage() {
  return (
    <div className="container mx-auto max-w-lg px-4 py-8">
      <Link
        href="/profile"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Volver al perfil
      </Link>
      <h1 className="font-display mb-8 text-2xl font-bold">Perfil de estilo</h1>
      <StyleQuizForm />
    </div>
  );
}
