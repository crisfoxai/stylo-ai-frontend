# FIXES SUMMARY - QA Bugs Frontend

**Dev:** Tomas (Frontend Developer)
**Branch:** `fix/qa-bugs-frontend`
**Fecha:** 2026-04-01
**Basado en:** TEST_RESULTS_FRONTEND.md (Facundo, QA)

---

## Bugs Arreglados

### BUG-001: Contraste de colores insuficiente (MEDIUM) - ARREGLADO

**Problema:** Textos con `text-accent` y `text-muted-foreground` no cumplian WCAG AA (4.5:1).

**Fix:**
- `accent DEFAULT`: #C67A5C -> #A85A3E (contrast ratio ~4.8:1 en fondo #FAFAFA)
- `muted-foreground`: #71717A -> #52525B (contrast ratio ~7.4:1 en fondo #FAFAFA, ~7:1 en fondo #F4F4F5)
- CSS vars actualizados en `styles/globals.css` para mantener consistencia
- Ring color actualizado para coincidir con nuevo accent

**Archivos:**
- `tailwind.config.ts` (accent DEFAULT, muted-foreground, ring)
- `styles/globals.css` (CSS custom properties)

---

### BUG-005: Headings no secuenciales (LOW) - ARREGLADO

**Problema:** Footer usaba `h4` sin `h3` previo, rompiendo la jerarquia secuencial para screen readers.

**Fix:** `h4` -> `h3` en las tres columnas del Footer (Producto, Legal, Empresa).

**Archivos:**
- `components/landing/Footer.tsx`

---

### BUG-006: Links sin indicador visual (LOW) - ARREGLADO

**Problema:** Links solo distinguibles por color, sin underline, afectando usuarios con daltonismo.

**Fix:** Agregado `underline` a todos los links inline de texto:
- FAQ: link "Contáctanos"
- Auth: toggle "Registrate" / "Inicia sesion"
- Dashboard: link "Ver todo"
- Settings: links "Terminos de uso" y "Privacidad"
- Footer: todos los links de navegacion
- Navbar: links con underline en estado activo y hover

**Archivos:**
- `components/landing/FAQ.tsx`
- `components/landing/Footer.tsx`
- `components/landing/Navbar.tsx`
- `app/auth/page.tsx`
- `app/dashboard/page.tsx`
- `app/settings/page.tsx`

---

### BUG-003: Settings links con href='#' (LOW) - ARREGLADO

**Problema:** Items de configuracion placeholder sin feedback visual de que no estan disponibles.

**Fix:**
- Agregado badge "Pronto" a items no implementados
- Agregado `opacity-60` para diferenciar visualmente items coming-soon
- Toast "Proximamente" ya existia en la implementacion previa

**Archivos:**
- `app/settings/page.tsx`

---

### BUG-004: Wardrobe filtros sin estado visual persistente (LOW) - ARREGLADO

**Problema:** Al seleccionar un filtro de categoria, el estado activo se perdia visualmente en el empty state.

**Fix:** El contador de prendas ahora muestra el nombre del filtro activo: `0 prendas en "Tops"` en vez de solo `0 prendas`.

**Archivos:**
- `app/wardrobe/page.tsx`

---

## Bugs NO arreglados (por indicacion)

| Bug | Motivo |
|-----|--------|
| BUG-002 (datos hardcodeados) | Esperado en fase de desarrollo |
| BUG-007 (performance dev mode) | Comportamiento normal de Next.js dev server |

---

## Verificacion

- Build exitoso: `npx next build` compila sin errores
- 9 archivos modificados, 122 inserciones, 39 eliminaciones
- Commit: `104cb1e`
