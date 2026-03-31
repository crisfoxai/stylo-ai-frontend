# Stylo AI — Next.js Landing Page Specification

**Version:** 1.0
**Date:** 2026-03-30
**Platform:** Next.js 14+ (App Router) deployed on Vercel
**Purpose:** Marketing / landing site for Stylo AI fashion assistant app

---

## Table of Contents

1. [Tech Stack](#1-tech-stack)
2. [Project Structure](#2-project-structure)
3. [TailwindCSS Configuration](#3-tailwindcss-configuration)
4. [Design Tokens & Typography](#4-design-tokens--typography)
5. [Page Specifications](#5-page-specifications)
6. [Component Specifications](#6-component-specifications)
7. [shadcn/ui Components Used](#7-shadcnui-components-used)
8. [SEO Strategy](#8-seo-strategy)
9. [Performance](#9-performance)
10. [Analytics](#10-analytics)
11. [API Routes](#11-api-routes)
12. [Responsive Breakpoints](#12-responsive-breakpoints)
13. [Deployment](#13-deployment)
14. [Environment Variables](#14-environment-variables)

---

## 1. Tech Stack

| Layer | Choice | Version |
|---|---|---|
| Framework | Next.js App Router | 14+ |
| Styling | TailwindCSS | 3.4+ |
| Component Library | shadcn/ui | latest |
| Animations | Framer Motion | 11+ |
| Data Fetching | React Query (TanStack Query) | 5+ |
| Language | TypeScript | 5+ |
| Fonts | Google Fonts (next/font) | — |
| Icons | Lucide React | latest |
| Forms | React Hook Form + Zod | latest |
| Deployment | Vercel | — |

---

## 2. Project Structure

```
stylo-ai-web/
├── app/
│   ├── layout.tsx                  # Root layout: fonts, metadata, providers
│   ├── page.tsx                    # Landing page (all sections assembled)
│   ├── pricing/
│   │   └── page.tsx                # Standalone pricing page
│   ├── blog/
│   │   ├── page.tsx                # Blog index
│   │   └── [slug]/
│   │       └── page.tsx            # Individual blog post (dynamic)
│   ├── waitlist/
│   │   └── page.tsx                # Standalone waitlist page
│   ├── legal/
│   │   ├── terms/
│   │   │   └── page.tsx
│   │   └── privacy/
│   │       └── page.tsx
│   └── api/
│       ├── waitlist/
│       │   └── route.ts            # POST: join waitlist
│       └── revalidate/
│           └── route.ts            # POST: ISR revalidation
│
├── components/
│   ├── ui/                         # shadcn/ui generated components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── accordion.tsx
│   │   ├── badge.tsx
│   │   ├── dialog.tsx
│   │   ├── sheet.tsx
│   │   ├── tabs.tsx
│   │   └── toast.tsx
│   │
│   ├── landing/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQ.tsx
│   │   ├── WaitlistForm.tsx
│   │   └── Footer.tsx
│   │
│   └── blog/
│       ├── BlogCard.tsx
│       └── BlogContent.tsx
│
├── lib/
│   ├── utils.ts                    # cn() helper, shared utilities
│   ├── api.ts                      # React Query hooks
│   ├── constants.ts                # Nav links, FAQ data, pricing data, features
│   └── validations.ts              # Zod schemas
│
├── public/
│   ├── images/
│   │   ├── app-mockup.png          # Hero phone mockup
│   │   ├── og-image.png            # OpenGraph 1200x630
│   │   └── logo.svg
│   └── fonts/                      # Self-hosted fallback (optional)
│
├── styles/
│   └── globals.css                 # Tailwind directives + CSS variables
│
├── tailwind.config.ts
├── next.config.ts
├── vercel.json
└── tsconfig.json
```

---

## 3. TailwindCSS Configuration

**File:** `tailwind.config.ts`

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Brand
        accent: {
          DEFAULT: "#C67A5C",
          50:  "#fdf5f2",
          100: "#fae8e0",
          200: "#f4cfc0",
          300: "#ecad93",
          400: "#e08060",
          500: "#C67A5C",
          600: "#b56143",
          700: "#974e37",
          800: "#7d4231",
          900: "#68392d",
        },
        primary: {
          DEFAULT: "#1A1A1A",
          foreground: "#FAFAFA",
        },
        background: "#FAFAFA",
        foreground: "#1A1A1A",
        muted: {
          DEFAULT: "#F4F4F5",
          foreground: "#71717A",
        },
        border: "#E4E4E7",
        ring: "#C67A5C",
      },
      fontFamily: {
        sans:    ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-plus-jakarta-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 6vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw, 3.5rem)",   { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.2",  letterSpacing: "-0.01em" }],
      },
      spacing: {
        section: "6rem",   // Default vertical section padding
        "section-sm": "4rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial":  "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":        "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(198,122,92,0.15) 0%, transparent 60%)",
        "noise":            "url('/images/noise.png')",
      },
      boxShadow: {
        "card-hover": "0 20px 60px -10px rgba(0,0,0,0.12)",
        "accent-glow": "0 0 40px rgba(198,122,92,0.25)",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};

export default config;
```

**File:** `styles/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 98%;
    --foreground: 0 0% 10%;
    --accent: 19 46% 57%;
    --accent-foreground: 0 0% 98%;
    --muted: 240 5% 96%;
    --muted-foreground: 240 4% 46%;
    --border: 240 6% 90%;
    --ring: 19 46% 57%;
    --radius: 0.75rem;
  }

  * {
    @apply border-border;
  }

  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply bg-background text-foreground font-sans;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-heading;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  .section-padding {
    @apply py-section px-4 sm:px-6 lg:px-8;
  }
}
```

---

## 4. Design Tokens & Typography

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `accent` | `#C67A5C` | CTAs, highlights, active states, borders |
| `primary` | `#1A1A1A` | Headings, primary text |
| `background` | `#FAFAFA` | Page background |
| `muted` | `#F4F4F5` | Card backgrounds, subtle sections |
| `muted-foreground` | `#71717A` | Supporting text, captions |
| `border` | `#E4E4E7` | Dividers, card borders |

### Typography Scale

| Role | Font | Weight | Size |
|---|---|---|---|
| Display headings | Plus Jakarta Sans | 800 (ExtraBold) | `clamp(2.5rem, 6vw, 4.5rem)` |
| Section headings | Plus Jakarta Sans | 700 (Bold) | `clamp(1.75rem, 3vw, 2.5rem)` |
| Card headings | Plus Jakarta Sans | 600 (SemiBold) | `1.25rem – 1.5rem` |
| Body | Inter | 400 | `1rem` |
| Body large | Inter | 400 | `1.125rem – 1.25rem` |
| Small / captions | Inter | 400 | `0.875rem` |
| Labels / badges | Inter | 500 (Medium) | `0.75rem – 0.875rem` |

### Font Loading (`app/layout.tsx`)

```typescript
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});
```

---

## 5. Page Specifications

### 5.1 Root Layout (`app/layout.tsx`)

**Responsibilities:**
- Inject Google Fonts CSS variables
- Set global metadata (title template, description, OpenGraph defaults)
- Wrap app in `QueryClientProvider` (React Query)
- Render `<Toaster />` (shadcn/ui toast)
- Register Vercel Analytics and Speed Insights

**Metadata:**
```typescript
export const metadata: Metadata = {
  metadataBase: new URL("https://styloai.app"),
  title: {
    default: "Stylo AI — Tu guardarropa, potenciado por IA",
    template: "%s | Stylo AI",
  },
  description:
    "Escanea tu ropa, descubre outfits personalizados y prueba looks virtualmente. La app de moda con inteligencia artificial para tu estilo único.",
  keywords: ["moda IA", "armario virtual", "outfits inteligentes", "fashion AI", "guardarropa digital"],
  authors: [{ name: "Stylo AI Team" }],
  creator: "Stylo AI",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://styloai.app",
    siteName: "Stylo AI",
    title: "Stylo AI — Tu guardarropa, potenciado por IA",
    description: "Escanea tu ropa, descubre outfits personalizados y prueba looks virtualmente.",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Stylo AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stylo AI — Tu guardarropa, potenciado por IA",
    description: "Escanea tu ropa, descubre outfits personalizados y prueba looks virtualmente.",
    images: ["/images/og-image.png"],
    creator: "@styloai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};
```

---

### 5.2 Landing Page (`app/page.tsx`)

Assembles all landing sections in order. No data fetching at this level (each section handles its own static data from `lib/constants.ts`).

**Section order:**
1. `<Navbar />`
2. `<Hero />`
3. `<Features />`
4. `<HowItWorks />`
5. `<Pricing />`
6. `<FAQ />`
7. `<WaitlistForm />`
8. `<Footer />`

**Structured Data (JSON-LD injected in layout or page):**
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Stylo AI",
  "applicationCategory": "LifestyleApplication",
  "operatingSystem": "iOS, Android",
  "description": "App de moda con inteligencia artificial para gestionar tu guardarropa y crear outfits personalizados.",
  "offers": [
    { "@type": "Offer", "price": "0", "priceCurrency": "USD", "name": "Free" },
    { "@type": "Offer", "price": "7.99", "priceCurrency": "USD", "billingPeriod": "P1M", "name": "Premium" }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "1200"
  }
}
```

---

### 5.3 Pricing Page (`app/pricing/page.tsx`)

**Metadata:**
```typescript
export const metadata: Metadata = {
  title: "Precios",
  description: "Elige el plan perfecto para ti. Gratis para siempre o Premium por $7.99/mes con todas las funciones.",
};
```

**Content:** Renders standalone `<Pricing />` component with additional comparison table below. Includes FAQ specific to billing. Ends with `<WaitlistForm />` CTA.

---

### 5.4 Blog Index (`app/blog/page.tsx`)

**Metadata:**
```typescript
export const metadata: Metadata = {
  title: "Blog de Moda e IA",
  description: "Consejos de estilo, tendencias de moda y cómo la inteligencia artificial está transformando la forma en que nos vestimos.",
};
```

**Data Fetching:** `generateStaticParams` + ISR with `revalidate = 3600`.

**Layout:** Grid of `<BlogCard />` components (3 cols desktop, 2 tablet, 1 mobile). Hero featured post at top (full-width card). Category filter tabs using shadcn `<Tabs />`.

**SEO:** Pagination with `rel="next"` / `rel="prev"`. Blog index generates its own sitemap entries.

---

### 5.5 Blog Post (`app/blog/[slug]/page.tsx`)

**Metadata:** Generated dynamically from post frontmatter via `generateMetadata()`.

**Content:** `<BlogContent />` renders MDX or HTML content. Table of contents sidebar on desktop. Reading time estimate. Author card. Related posts section at bottom.

**Structured Data:** `Article` schema with `datePublished`, `dateModified`, `author`, `image`.

---

### 5.6 Waitlist Page (`app/waitlist/page.tsx`)

**Metadata:**
```typescript
export const metadata: Metadata = {
  title: "Únete a la lista de espera",
  description: "Sé de los primeros en usar Stylo AI. Únete ahora y obtén acceso anticipado gratuito.",
};
```

Standalone page with full-screen `<WaitlistForm />` variant (no navbar/footer distractions). Includes social proof counter (e.g., "2,400+ personas ya en lista"). Used for ad landing pages and email campaigns.

---

### 5.7 Legal Pages

Both `terms` and `privacy` share a minimal layout: Navbar + prose content + Footer.
Content is static MDX loaded from `content/legal/` directory.

---

## 6. Component Specifications

### 6.1 `Navbar.tsx`

**Props:** None (reads pathname from `usePathname`)

**UI Elements:**
- Logo (SVG, links to `/`)
- Desktop nav links: Features, Cómo funciona, Precios, Blog
- CTA button: "Unirse a la lista" → `/waitlist`
- Mobile: hamburger icon opens shadcn `<Sheet />` from right side

**Behavior:**
- Starts transparent, transitions to `bg-background/80 backdrop-blur-md border-b border-border` on scroll > 60px
- Active link gets `text-accent font-medium`
- Sheet closes on route change

**Responsive:**
- `sm–md`: Logo + hamburger only
- `lg+`: Full nav links visible, Sheet hidden

**Animation:** Framer Motion `useScroll` to drive background opacity transition.

```typescript
interface NavItem {
  label: string;
  href: string;
}
```

---

### 6.2 `Hero.tsx`

**Props:** None (static content)

**UI Elements:**
- Pre-headline badge: `<Badge variant="outline">` — "Ahora en beta"
- Main headline: "Tu guardarropa, potenciado por IA" — `font-heading text-display-xl`
- Sub-headline: Supporting sentence about personalized outfits — `text-lg text-muted-foreground max-w-xl`
- Primary CTA: shadcn `<Button size="lg">` — "Unirse gratis" → `/waitlist`
- Secondary CTA: shadcn `<Button variant="ghost" size="lg">` — "Ver demo" (opens Dialog with video embed)
- App mockup: `<Image>` component (phone PNG, right side desktop, centered mobile)
- Social proof strip: Avatars + "2,400+ early adopters"
- Background: `bg-hero-glow` radial gradient behind hero area

**Layout:**
- Desktop: 2-col grid (text left 50%, mockup right 50%)
- Mobile: single col, text top, mockup below

**Animations (Framer Motion):**
```typescript
// Text block fades in and slides up on mount
variants={{
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
}}

// Mockup image: slightly delayed, slight scale from 0.95
variants={{
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } }
}}
```

**SEO:** Section contains `<h1>` tag.

---

### 6.3 `Features.tsx`

**Props:**
```typescript
interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string; // e.g., "Próximamente"
}
```

**Feature Cards (4):**

| # | Title | Icon | Description |
|---|---|---|---|
| 1 | Escaneo con IA | `ScanLine` | Fotografía tus prendas y la IA las cataloga, identifica colores y materiales automáticamente. |
| 2 | Outfits inteligentes | `Sparkles` | Recibe sugerencias de outfits personalizadas según el clima, ocasión y tu estilo personal. |
| 3 | Prueba virtual | `Shirt` | Combina prendas virtualmente antes de vestirte. Visualiza el look completo en segundos. |
| 4 | Aprende contigo | `Brain` | Cuanto más la usas, más te conoce. La IA mejora sus sugerencias con cada interacción. |

**UI Elements:**
- Section label: `<Badge>` — "Funcionalidades"
- Section heading: `<h2>` — "Todo lo que necesitas para vestir mejor"
- 4 shadcn `<Card>` components in a grid
- Each card: accent-colored icon container, title, description, optional badge

**Layout:**
- Mobile: 1 col
- `sm`: 2 cols
- `lg`: 4 cols

**Animations:** Stagger children using Framer Motion `staggerChildren: 0.1` on container. Each card fades up.

---

### 6.4 `HowItWorks.tsx`

**Props:**
```typescript
interface Step {
  number: string;   // "01", "02", "03"
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string;   // Optional step screenshot
}
```

**Steps (3):**

| # | Title | Description |
|---|---|---|
| 01 | Escanea tu ropa | Abre la app, apunta la cámara a tus prendas y deja que la IA haga el trabajo de catalogar todo tu armario. |
| 02 | Pide tu outfit | Dile a Stylo qué tienes planeado —una cita, el trabajo, el gym— y recibirás combinaciones perfectas al instante. |
| 03 | Sal con estilo | Confirma el look, ponlo a prueba virtualmente y sal de casa con seguridad sabiendo que vas impecable. |

**UI Elements:**
- Section label: `<Badge>` — "Cómo funciona"
- Section heading: `<h2>` — "De armario caótico a looks perfectos en 3 pasos"
- Steps rendered as vertical timeline on mobile, horizontal row on desktop
- Connecting line (dashed, accent color) between steps on desktop
- Step number displayed large and semi-transparent as decorative background element

**Layout:**
- Mobile: vertical stepper (number + content below)
- `lg`: horizontal 3-col with connector line

---

### 6.5 `Pricing.tsx`

**Props:**
```typescript
interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: { text: string; included: boolean }[];
  cta: string;
  ctaHref: string;
  highlighted: boolean;
  badge?: string;
}
```

**Plans:**

**Free — $0**
- Hasta 20 prendas escaneadas
- 3 sugerencias de outfit por dia
- Catalogo basico de colores
- X Prueba virtual
- X Aprendizaje personalizado
- X Soporte prioritario
- CTA: "Empezar gratis"

**Premium — $7.99/mes** (highlighted, badge: "Mas popular")
- Prendas ilimitadas
- Outfits ilimitados con IA
- Catalogo avanzado (materiales, temporada, ocasion)
- Prueba virtual de looks
- IA que aprende tu estilo
- Soporte prioritario
- CTA: "Unirse a la lista"

**UI Elements:**
- Section label: `<Badge>` — "Precios"
- Section heading: `<h2>` — "Simple, transparente, sin sorpresas"
- Toggle: Mensual / Anual (save 20% badge on annual using shadcn `<Tabs />`)
- 2 shadcn `<Card>` components side by side
- Highlighted card gets `border-accent bg-primary text-primary-foreground` with box shadow
- Feature rows: checkmark (accent colored) or X mark (muted)
- Money-back guarantee note below cards

**Layout:**
- Mobile: stacked cards
- `md+`: 2-col grid, centered, max-width 900px

---

### 6.6 `FAQ.tsx`

**Props:**
```typescript
interface FAQItem {
  question: string;
  answer: string;
}
```

**FAQ Items (8):**

1. **¿Cuándo estará disponible Stylo AI?**
   Estamos en beta cerrada. Únete a la lista de espera para ser de los primeros en acceder cuando lancemos.

2. **¿En qué plataformas estará disponible?**
   Lanzamos en iOS y Android simultáneamente. La versión web estará disponible en una segunda fase.

3. **¿Cómo funciona el escaneo con IA?**
   La cámara de tu teléfono captura la prenda, y nuestro modelo de visión artificial identifica tipo, color, patrón y material con más del 95% de precisión.

4. **¿Mis fotos de ropa son privadas?**
   Totalmente. Tus imágenes se procesan de forma cifrada y nunca se comparten con terceros. Puedes eliminar tu cuenta y todos tus datos en cualquier momento.

5. **¿El plan gratuito tiene publicidad?**
   No. El plan gratuito es completamente libre de anuncios, simplemente tiene un límite en el número de funciones avanzadas.

6. **¿Puedo cancelar Premium en cualquier momento?**
   Sí. Cancelas cuando quieras desde la app, sin permanencia ni penalizaciones.

7. **¿La IA funciona para todos los estilos?**
   Sí. La IA aprende de tus preferencias y no impone un estilo concreto. Si eres minimalista, streetwear o clásico, se adapta a ti.

8. **¿Cómo de precisa es la prueba virtual?**
   La prueba virtual usa tu silueta para superponer las prendas. En fase beta tiene una precisión visual del ~85%, que mejoramos continuamente.

**UI Elements:**
- Section label: `<Badge>` — "FAQ"
- Section heading: `<h2>` — "Preguntas frecuentes"
- shadcn `<Accordion type="single" collapsible>` — all items
- Each item: `<AccordionItem>`, `<AccordionTrigger>`, `<AccordionContent>`
- "¿No encuentras respuesta?" CTA below → link to email/support

**Layout:** Single column, max-width 760px, centered.

**Structured Data (FAQ Schema):**
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Cuándo estará disponible Stylo AI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Estamos en beta cerrada..."
      }
    }
  ]
}
```

---

### 6.7 `WaitlistForm.tsx`

**Props:**
```typescript
interface WaitlistFormProps {
  variant?: "inline" | "standalone";  // "inline" = landing section, "standalone" = full page
  heading?: string;
  subheading?: string;
}
```

**Default content:**
- Heading: "Sé el primero en saberlo"
- Sub: "Únete a más de 2,400 personas que ya están en la lista. Acceso anticipado gratuito."
- Input: email (type="email", placeholder="tu@email.com")
- Submit button: "Unirme a la lista" (accent background)
- Below form: "Sin spam. Solo te avisamos cuando lances." + privacy link
- Success state: checkmark animation + "¡Perfecto! Te avisamos pronto."
- Error state: inline error message via Toast

**Form Validation (Zod + React Hook Form):**
```typescript
const waitlistSchema = z.object({
  email: z.string().email("Introduce un email válido").min(5).max(254),
});
```

**Submission:** POSTs to `/api/waitlist`. Uses React Query `useMutation`.

**Layout (inline):**
- Mobile: stacked (input full-width, button full-width below)
- `sm+`: input + button in a row (flex)
- Section background: subtle gradient or `bg-muted` to visually distinguish

**Animations:** On success, form slides up and success message fades in.

---

### 6.8 `Footer.tsx`

**Props:** None (static content from `lib/constants.ts`)

**UI Elements:**
- Logo + tagline ("Tu guardarropa, potenciado por IA")
- Navigation columns:
  - **Producto:** Funcionalidades, Cómo funciona, Precios, Blog
  - **Legal:** Términos de uso, Política de privacidad
  - **Empresa:** Sobre nosotros, Contacto, Press kit
- Social icons (Lucide or custom SVG): Instagram, TikTok, Twitter/X
- Bottom bar: "© 2026 Stylo AI. Todos los derechos reservados." + language selector (if multilingual planned)

**Layout:**
- Mobile: stacked columns (logo top, nav below, socials last)
- `md`: 2-col (logo+socials left, nav right)
- `lg`: 4-col grid

---

### 6.9 `BlogCard.tsx`

**Props:**
```typescript
interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;         // ISO 8601
  readingTime: number;         // minutes
  category: string;
  author: {
    name: string;
    avatar: string;
  };
  featured?: boolean;
}
```

**UI:** shadcn `<Card>` with `next/image` cover, category `<Badge>`, title, excerpt (truncated at 2 lines), author avatar + name, date, reading time. Entire card is a link. Hover: slight scale + shadow.

---

### 6.10 `BlogContent.tsx`

**Props:**
```typescript
interface BlogContentProps {
  content: string;  // HTML or MDX compiled output
  toc?: { id: string; text: string; level: number }[];
}
```

**UI:** `prose prose-neutral` TailwindCSS typography. Table of contents sidebar (sticky, desktop only). Code blocks syntax-highlighted. Images use `next/image`.

---

## 7. shadcn/ui Components Used

Install via: `npx shadcn-ui@latest add <component>`

| Component | Where Used |
|---|---|
| `Button` | Navbar CTA, Hero CTAs, form submit, pricing cards |
| `Card` | Feature cards, pricing cards, blog cards |
| `Input` | WaitlistForm email input |
| `Accordion` | FAQ section |
| `Badge` | Section labels, plan badges, blog categories, "Próximamente" tags |
| `Dialog` | Hero "Ver demo" video modal |
| `Sheet` | Mobile navigation drawer |
| `Tabs` | Blog category filter, pricing monthly/annual toggle |
| `Toast` / `Toaster` | Waitlist form success/error feedback |

**shadcn/ui config (`components.json`):**
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "styles/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

---

## 8. SEO Strategy

### 8.1 Metadata

- Every page exports `metadata` or `generateMetadata()`
- Title template: `"%s | Stylo AI"` — guarantees brand suffix on all pages
- Canonical URLs set via `alternates.canonical` on each page
- `robots.txt` served via `app/robots.ts`

### 8.2 OpenGraph & Twitter Cards

- Default OG image: `/images/og-image.png` (1200x630)
- Blog posts generate dynamic OG images via `next/og` (`app/blog/[slug]/opengraph-image.tsx`)

**Dynamic OG Image (`app/blog/[slug]/opengraph-image.tsx`):**
```typescript
import { ImageResponse } from "next/og";
export const runtime = "edge";
export const size = { width: 1200, height: 630 };

export default async function OGImage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return new ImageResponse(
    <div style={{ background: "#FAFAFA", display: "flex", width: "100%", height: "100%", padding: "60px" }}>
      <h1 style={{ fontFamily: "Plus Jakarta Sans", fontSize: 64, color: "#1A1A1A" }}>{post.title}</h1>
    </div>
  );
}
```

### 8.3 Sitemap (`app/sitemap.ts`)

```typescript
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getAllPostSlugs();
  const staticPages = [
    { url: "https://styloai.app", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://styloai.app/pricing", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://styloai.app/blog", lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: "https://styloai.app/waitlist", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];
  const blogPages = blogPosts.map((slug) => ({
    url: `https://styloai.app/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...staticPages, ...blogPages];
}
```

### 8.4 robots.txt (`app/robots.ts`)

```typescript
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/legal/"] },
    sitemap: "https://styloai.app/sitemap.xml",
  };
}
```

### 8.5 Structured Data

| Page | Schema Type |
|---|---|
| Landing | `SoftwareApplication`, `Organization` |
| FAQ section | `FAQPage` |
| Blog post | `Article`, `BreadcrumbList` |
| Pricing | `Offer` (within `SoftwareApplication`) |

### 8.6 Target Keywords

- Primary: "app moda IA", "guardarropa virtual inteligente", "outfits con inteligencia artificial"
- Long-tail: "cómo organizar mi armario con IA", "app para combinar ropa inteligente"
- Blog content anchors SEO with informational content around fashion + AI

---

## 9. Performance

### 9.1 Image Optimization

All images use `next/image` with:
- `priority={true}` on hero mockup (LCP element)
- `sizes` attribute for responsive images
- `placeholder="blur"` with `blurDataURL` for blog covers
- WebP/AVIF served automatically by Next.js
- Hero mockup: `width={480} height={960}` (intrinsic), displayed at various sizes via `sizes="(max-width: 768px) 100vw, 50vw"`

### 9.2 Font Loading Strategy

- `next/font/google` with `display: "swap"` to prevent FOIT
- Only load needed weights (no font-weight 100-900 sprawl)
- Fonts preloaded in `<head>` by Next.js automatically

### 9.3 Code Splitting

- Each landing section is a separate component — Next.js splits automatically
- Blog `[slug]/page.tsx` uses dynamic imports for heavy MDX renderer:
  ```typescript
  const BlogContent = dynamic(() => import("@/components/blog/BlogContent"), { ssr: true });
  ```

### 9.4 Core Web Vitals Targets

| Metric | Target | Strategy |
|---|---|---|
| LCP | < 2.5s | `priority` image, font preload, no render-blocking resources |
| FID / INP | < 200ms | Minimal JS on landing, deferred analytics |
| CLS | < 0.1 | Fixed image dimensions, font `size-adjust`, no layout shifts |
| TTFB | < 800ms | Vercel Edge Network, ISR for blog |

### 9.5 Bundle Size

- Analyze with `ANALYZE=true next build` using `@next/bundle-analyzer`
- Target: < 150kB first load JS for landing page
- Framer Motion: import only used modules (`import { motion } from "framer-motion"` — tree-shaken)
- shadcn/ui: only install components actually used

### 9.6 Caching

- Static pages (landing, pricing): `force-static` — served from CDN edge
- Blog posts: ISR with `revalidate = 3600` (1 hour)
- Blog index: ISR with `revalidate = 900` (15 min)
- API routes: no caching (POST endpoints)

---

## 10. Analytics

### 10.1 Vercel Analytics

```typescript
// app/layout.tsx
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

// In <body>:
<Analytics />
<SpeedInsights />
```

Tracks page views, Web Vitals automatically. Zero configuration, privacy-friendly.

### 10.2 Google Analytics 4

```typescript
// lib/analytics.ts
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export function pageview(url: string) {
  window.gtag("config", GA_TRACKING_ID, { page_path: url });
}

export function event({ action, category, label, value }: GAEvent) {
  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value,
  });
}
```

**Load Strategy:** GA script loaded with `strategy="afterInteractive"` via `next/script` to not block LCP.

### 10.3 Key Events to Track

| Event | Trigger |
|---|---|
| `waitlist_join` | Successful waitlist form submission |
| `waitlist_start` | User focuses on email input |
| `demo_open` | User clicks "Ver demo" button |
| `pricing_view` | User scrolls to pricing section |
| `plan_select` | User clicks a pricing CTA |
| `faq_open` | User opens an FAQ accordion item |
| `blog_read` | User visits a blog post |

### 10.4 Consent

- Cookie banner on first visit (simple implementation: `localStorage` flag)
- GA only initializes after consent is granted
- Vercel Analytics is cookieless — no consent required

---

## 11. API Routes

### 11.1 `POST /api/waitlist`

**File:** `app/api/waitlist/route.ts`

**Purpose:** Accepts an email address, validates it, and stores it to the backend (Stylo AI API or directly to a database/mailing list service).

**Request Body:**
```json
{ "email": "usuario@ejemplo.com" }
```

**Implementation:**
```typescript
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email().min(5).max(254),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = schema.parse(body);

    // Option A: Forward to Stylo AI backend
    const response = await fetch(`${process.env.STYLO_API_URL}/waitlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.STYLO_API_SECRET}`,
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      // Handle "already registered" case gracefully
      if (response.status === 409) {
        return NextResponse.json(
          { message: "Este email ya está en la lista." },
          { status: 409 }
        );
      }
      throw new Error("Backend error");
    }

    // Option B (additional): Add to Mailchimp/Resend audience
    // await addToMailingList(email);

    return NextResponse.json(
      { message: "¡Perfecto! Te avisamos cuando lancemos." },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Email no válido.", errors: error.errors },
        { status: 400 }
      );
    }
    console.error("[waitlist]", error);
    return NextResponse.json(
      { message: "Algo salió mal. Inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
```

**Rate Limiting:** Apply Vercel's built-in rate limiting or use `upstash/ratelimit`:
```typescript
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "60 s"), // 5 requests per minute per IP
});

// In POST handler, before processing:
const ip = req.headers.get("x-forwarded-for") ?? "unknown";
const { success } = await ratelimit.limit(ip);
if (!success) return NextResponse.json({ message: "Demasiadas solicitudes." }, { status: 429 });
```

---

### 11.2 `POST /api/revalidate`

**File:** `app/api/revalidate/route.ts`

**Purpose:** Triggered by CMS webhook to revalidate ISR blog pages on new content.

```typescript
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret");
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { slug, type } = await req.json();

  if (type === "blog") {
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/blog");
  }

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
```

---

## 12. Responsive Breakpoints

Following Tailwind's default breakpoints with mobile-first approach:

| Breakpoint | Min-width | Layout Changes |
|---|---|---|
| `default` (mobile) | 0px | Single column, full-width elements, hamburger nav, stacked pricing |
| `sm` | 640px | 2-col feature grid, inline waitlist form (row), 2-col blog grid |
| `md` | 768px | 2-col pricing cards, footer 2-col, blog featured post wider |
| `lg` | 1024px | Full nav visible (Sheet hidden), 4-col features, 3-col How It Works with connector, 3-col blog grid, ToC sidebar in blog |
| `xl` | 1280px | Wider container, larger hero mockup, section padding increased |
| `2xl` | 1400px | Container max-width cap at 1400px |

### Detailed Breakpoint Changes

**Navbar:**
- `< lg`: Logo + hamburger → Sheet drawer
- `>= lg`: Logo + nav links + CTA button (no hamburger)

**Hero:**
- `< lg`: Centered text block → phone mockup below (stacked)
- `>= lg`: 2-column split (text 55%, mockup 45%)

**Features:**
- `< sm`: 1 card per row
- `sm–lg`: 2 cards per row
- `>= lg`: 4 cards in a row

**How It Works:**
- `< lg`: Vertical numbered list
- `>= lg`: Horizontal 3-step row with dashed connector line

**Pricing:**
- `< md`: Stacked (Free on top, Premium below)
- `>= md`: Side by side, centered, max-width 900px

**FAQ:**
- All breakpoints: single column, max-width 760px centered

**Waitlist Form:**
- `< sm`: Stacked (input, then button)
- `>= sm`: Side by side (input flex-1, button fixed width)

**Footer:**
- `< md`: Single column stack
- `md`: 2 columns (branding + nav merged)
- `>= lg`: 4 columns (branding, product links, legal, company)

**Blog Grid:**
- `< sm`: 1 col
- `sm–lg`: 2 cols
- `>= lg`: 3 cols; featured post spans full width at top

---

## 13. Deployment

### 13.1 Vercel Configuration (`vercel.json`)

```json
{
  "framework": "nextjs",
  "regions": ["mad1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=()"
        }
      ]
    },
    {
      "source": "/fonts/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/images/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=86400, stale-while-revalidate=604800" }
      ]
    }
  ],
  "redirects": [
    { "source": "/beta", "destination": "/waitlist", "permanent": false }
  ]
}
```

### 13.2 Next.js Configuration (`next.config.ts`)

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.styloai.app" },
      { protocol: "https", hostname: "images.unsplash.com" }, // Blog placeholder images
    ],
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: process.env.ALLOWED_ORIGIN ?? "*" },
          { key: "Access-Control-Allow-Methods", value: "POST, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Content-Type" },
        ],
      },
    ];
  },
};

export default nextConfig;
```

### 13.3 Branch & Preview Strategy

| Branch | Environment | URL |
|---|---|---|
| `main` | Production | `styloai.app` |
| `staging` | Staging | `staging.styloai.app` (Vercel alias) |
| `feature/*` | Preview | `stylo-ai-git-feature-xxx.vercel.app` |

- PR previews auto-deployed by Vercel
- Production deployments triggered on merge to `main`
- Environment variables scoped per environment (Production / Preview / Development)

---

## 14. Environment Variables

**File:** `.env.local` (never commit)

```bash
# Public (exposed to browser, prefix NEXT_PUBLIC_)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=https://styloai.app

# Server-only
STYLO_API_URL=https://api.styloai.app/v1
STYLO_API_SECRET=<secret>

REVALIDATE_SECRET=<random-string>

# Upstash (rate limiting)
UPSTASH_REDIS_REST_URL=https://xxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=<token>

# Optional: Email service (Resend / Mailchimp)
RESEND_API_KEY=re_xxxxxxxxxxxx
MAILCHIMP_API_KEY=xxxxxxxx-usX
MAILCHIMP_AUDIENCE_ID=xxxxxxxxxx
```

**Vercel Dashboard:** Set all production values under Project → Settings → Environment Variables. Never expose `STYLO_API_SECRET` or `REVALIDATE_SECRET` as `NEXT_PUBLIC_`.

---

## Appendix A: `lib/constants.ts` Structure

```typescript
export const NAV_LINKS = [
  { label: "Funcionalidades", href: "/#features" },
  { label: "Cómo funciona", href: "/#how-it-works" },
  { label: "Precios", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/styloai", icon: "Instagram" },
  { label: "TikTok", href: "https://tiktok.com/@styloai", icon: "Music2" },
  { label: "Twitter", href: "https://twitter.com/styloai", icon: "Twitter" },
];

export const FEATURES: Feature[] = [ /* ... as defined in 6.3 */ ];
export const HOW_IT_WORKS_STEPS: Step[] = [ /* ... as defined in 6.4 */ ];
export const PRICING_PLANS: PricingPlan[] = [ /* ... as defined in 6.5 */ ];
export const FAQ_ITEMS: FAQItem[] = [ /* ... as defined in 6.6 */ ];
```

---

## Appendix B: `lib/api.ts` — React Query Hooks

```typescript
import { useMutation } from "@tanstack/react-query";

interface WaitlistPayload {
  email: string;
}

interface WaitlistResponse {
  message: string;
}

export function useJoinWaitlist() {
  return useMutation<WaitlistResponse, Error, WaitlistPayload>({
    mutationFn: async ({ email }) => {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message ?? "Error desconocido");
      }
      return res.json();
    },
  });
}
```

---

*End of specification. Last updated: 2026-03-30.*
