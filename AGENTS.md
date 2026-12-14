# AGENTS.md — Multi-Agent Execution & Maintenance Contract

This repository follows a modular, predictable layout designed for autonomous coding agents and human architects working together.

## Folder Ownership & Boundaries
- `app/` — Next.js 15 App Router entrypoints, metadata, OG image generation, SEO routes (`robots.ts`, `sitemap.ts`, `manifest.ts`), global CSS, error boundaries, and API route handlers (`app/api/*`).
- `components/ui/` — Stateless, accessible Shadcn/Radix UI primitives (`button`, `badge`, `card`, `tabs`, `accordion`, `dialog`, `tooltip`, `bento-card`, `error-boundary`, `theme-toggle`, `scroll-progress`).
- `components/interactive/` — Client-side interactive engines (`interactive_canvas.tsx`, `terminal_console.tsx`, `fluid_sim_canvas.tsx`, `audio_visualizer.tsx`, `micro_compiler.tsx`, `architecture_flow.tsx`, `contribution_grid.tsx`). Must always be wrapped in `<ErrorBoundary />` by their parent sections.
- `components/sections/` — Page-level layout sections (`navbar`, `hero-section`, `bento-grid-section`, `featured-work-card`, `tech-matrix-card`, `metrics-card`, `lab-section`, `work-history-card`, `contact-section`, `footer`).
- `hooks/` — Reusable React 19 hooks (`use-theme`, `use-reduced-motion`, `use-intersection`, `use-media-query`).
- `lib/` — Pure utilities (`utils.ts`) and typed portfolio datasets (`portfolio-data.ts`).
- `types/` — Strict TypeScript interfaces (`portfolio.ts`).

## Agent Guardrails
1. **Strict Type Safety**: Run `npm run typecheck` (`tsc --noEmit`) after any type or component change. Never disable strict checks or introduce `@ts-ignore`.
2. **React 19 Hygiene**: Prefer pure render functions, stable `useCallback`/`useMemo` references for Canvas engines, and deterministic hydration (never read `window`/`localStorage` during SSR render; use `useEffect`).
3. **Zero Layout Shift**: Reserve explicit aspect ratios or fixed minimum heights (`min-h-[...]`) on all Canvas viewports, Bento cards, and async widgets.
4. **Bundle Discipline**: Keep third-party dependencies lean. Prefer lightweight math-driven Canvas2D 3D projection over multi-megabyte WebGL runtimes unless specifically needed.
5. **Verification Checklist**:
   - `npm run typecheck` passes with 0 errors.
   - `npm run lint` passes with 0 warnings/errors.
   - `npm run build` succeeds cleanly.
   - Interactive verification: Hero 3D Canvas toggles (`Rotate`, `Scale`, `Wireframe`, `Physics`), Terminal CLI commands (`help`, `about`, `stack`, `contact`, `clear`), Lab experiments, Theme Toggle, and Contact Form submission.
