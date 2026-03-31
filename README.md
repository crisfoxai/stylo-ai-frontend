# Stylo AI — Frontend

Landing page + web app para [Stylo AI](https://styloai.app), tu guardarropa potenciado por IA.

## Stack

- **Next.js 14+** (App Router)
- **TailwindCSS** + **shadcn/ui**
- **React Query v5** (data fetching)
- **Firebase Auth** (autenticación)
- **Framer Motion** (animaciones)
- **Vitest** + **Testing Library** (tests)

## Inicio rápido

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.local.example .env.local
# Completar las variables en .env.local

# Desarrollo
npm run dev

# Build de producción
npm run build

# Tests
npm run test

# Tests con cobertura
npm run test:coverage
```

## Estructura del proyecto

```
app/                  # Next.js App Router pages
  auth/               # Login / Register
  dashboard/          # Panel principal
  wardrobe/           # Gestión de guardarropa
  recommendations/    # Recomendaciones de outfits
  favorites/          # Outfits favoritos
  settings/           # Configuración
  pricing/            # Planes y precios
  features/           # Funcionalidades
  faq/                # Preguntas frecuentes
  waitlist/           # Lista de espera
  legal/              # Términos y privacidad
  api/                # API Routes (waitlist, revalidate)
components/
  landing/            # Componentes de la landing page
  ui/                 # shadcn/ui components
  providers/          # Context providers (Auth, Query, Toast)
lib/                  # Utilidades, API hooks, Firebase, validaciones
styles/               # CSS global + Tailwind
__tests__/            # Tests (Vitest + Testing Library)
public/               # Assets estáticos
```

## Design System

- **Colores:** Terracotta `#C67A5C` (accent), `#1A1A1A` (primary), `#FAFAFA` (background)
- **Tipografía:** Plus Jakarta Sans (headings), Inter (body)
- **Componentes:** shadcn/ui sobre Radix UI primitives

## Deploy

Desplegado automáticamente en **Vercel** via GitHub Actions (`.github/workflows/deploy.yml`).

## Licencia

Propietario. Todos los derechos reservados.
