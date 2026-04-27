'use client';

export const dynamic = 'force-dynamic';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiGet, apiPatch } from '@/lib/api-client';
import { useAuth } from '@/hooks/use-auth';
import { Loader2, ChevronRight } from 'lucide-react';

interface UserProfile {
  _id: string;
  email: string;
  displayName: string;
  photoUrl?: string;
}

const schema = z.object({
  displayName: z.string().min(1, 'Requerido').max(60),
});

export default function ProfilePage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery<UserProfile>({
    queryKey: ['users', 'me'],
    queryFn: () => apiGet('/users/me'),
  });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isDirty } } = useForm({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (profile) reset({ displayName: profile.displayName });
  }, [profile, reset]);

  const mutation = useMutation({
    mutationFn: (data: { displayName: string }) => apiPatch('/users/me', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users', 'me'] }),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-lg px-4 py-8">
      <h1 className="font-display mb-6 text-2xl font-bold">Mi perfil</h1>

      <div className="space-y-6">
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
          {profile?.photoUrl ? (
            <div className="relative h-16 w-16 overflow-hidden rounded-full">
              <Image src={profile.photoUrl} alt="Avatar" fill className="object-cover" sizes="64px" />
            </div>
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
              {profile?.displayName?.[0]?.toUpperCase() ?? '?'}
            </div>
          )}
          <div>
            <p className="font-semibold">{profile?.displayName}</p>
            <p className="text-sm text-muted-foreground">{profile?.email ?? user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit((d) => mutation.mutate(d as { displayName: string }))} className="space-y-4 rounded-2xl border border-border bg-card p-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium">Nombre</label>
            <input
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...register('displayName')}
            />
            {errors.displayName && (
              <p className="mt-1 text-xs text-destructive">{errors.displayName.message as string}</p>
            )}
          </div>

          {mutation.isSuccess && (
            <p className="text-xs text-green-600">Perfil actualizado.</p>
          )}

          <button
            type="submit"
            disabled={!isDirty || isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Guardar cambios
          </button>
        </form>

        <Link
          href="/profile/style"
          className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
        >
          <div>
            <p className="font-medium">Perfil de estilo</p>
            <p className="text-sm text-muted-foreground">Configurá tus preferencias de moda</p>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}
