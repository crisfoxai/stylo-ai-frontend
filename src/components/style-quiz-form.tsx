'use client';

import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { apiGet, apiPut } from '@/lib/api-client';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StyleProfile {
  preferredStyles: string[];
  preferredColors: string[];
  commonOccasions: string[];
}

const STYLES = ['casual', 'formal', 'sporty', 'bohemian', 'minimalist', 'streetwear'];
const COLORS = ['black', 'white', 'navy', 'gray', 'beige', 'earthy', 'bold'];
const OCCASIONS = ['work', 'casual', 'date night', 'gym', 'beach', 'travel', 'formal event'];

const schema = z.object({
  preferredStyles: z.array(z.string()),
  preferredColors: z.array(z.string()),
  commonOccasions: z.array(z.string()),
});

type FormValues = z.infer<typeof schema>;

function ToggleGroup({
  options,
  selected,
  onChange,
}: {
  options: string[];
  selected: string[];
  onChange: (v: string[]) => void;
}) {
  function toggle(item: string) {
    onChange(
      selected.includes(item) ? selected.filter((s) => s !== item) : [...selected, item]
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => toggle(opt)}
          className={cn(
            'rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition-colors',
            selected.includes(opt)
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export function StyleQuizForm() {
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery<StyleProfile>({
    queryKey: ['users', 'me', 'style-profile'],
    queryFn: () => apiGet('/users/me/style-profile'),
  });

  const { watch, setValue, handleSubmit, reset, formState: { isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { preferredStyles: [], preferredColors: [], commonOccasions: [] },
  });

  const values = watch();

  useEffect(() => {
    if (profile) reset(profile);
  }, [profile, reset]);

  const mutation = useMutation({
    mutationFn: (data: FormValues) => apiPut('/users/me/style-profile', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users', 'me', 'style-profile'] }),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-8">
      <section>
        <h2 className="mb-3 font-semibold">Estilos preferidos</h2>
        <ToggleGroup
          options={STYLES}
          selected={values.preferredStyles}
          onChange={(v) => setValue('preferredStyles', v, { shouldDirty: true })}
        />
      </section>

      <section>
        <h2 className="mb-3 font-semibold">Colores favoritos</h2>
        <ToggleGroup
          options={COLORS}
          selected={values.preferredColors}
          onChange={(v) => setValue('preferredColors', v, { shouldDirty: true })}
        />
      </section>

      <section>
        <h2 className="mb-3 font-semibold">Ocasiones frecuentes</h2>
        <ToggleGroup
          options={OCCASIONS}
          selected={values.commonOccasions}
          onChange={(v) => setValue('commonOccasions', v, { shouldDirty: true })}
        />
      </section>

      {mutation.isSuccess && (
        <p className="text-sm text-green-600">Perfil de estilo guardado.</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Guardar perfil de estilo
      </button>
    </form>
  );
}
