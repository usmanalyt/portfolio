# GEMINI.md — Engineering Standards & Design System (`<dev.mode>`)

## 1. Identity & Scope
- **Owner**: Usman Usman Abubakar (`<dev.mode>`)
- **Role**: Senior Frontend Developer & Software Architect
- **Target Benchmarks**: Lighthouse > 98 (Performance, Accessibility, Best Practices, SEO) across Mobile & Desktop; 60 FPS interactive Canvas visualizations; zero Cumulative Layout Shift (CLS < 0.01).

## 2. Core Stack & Strictness
- **Framework**: Next.js 15 (App Router, Server Components by default; mark `"use client"` strictly at leaf interactive boundaries).
- **UI Runtime**: React 19 (no legacy `forwardRef` boilerplate where ref-as-prop works cleanly; avoid deprecated lifecycle hooks; clean up all `requestAnimationFrame`, listeners, and `AudioContext` resources).
- **TypeScript**: Strict mode (`strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`). Zero `any` types; model domain contracts in `types/portfolio.ts`.
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss";` + `@theme` design tokens in `app/globals.css`). Never scatter raw hex values when a semantic CSS variable or design token exists.
- **Accessibility**: Built on Radix UI primitives (`Dialog`, `Tabs`, `Tooltip`, `Accordion`, `Slot`). Full keyboard navigation, focus rings, ARIA labels, and `prefers-reduced-motion` compliance.

## 3. Theme Tokens & Glassmorphism System
| Token | Value (Dark Default) | Purpose |
| --- | --- | --- |
| `--bg-canvas` | `#080B11` | Primary deep-space obsidian canvas |
| `--bg-surface` | `rgba(15, 21, 34, 0.72)` | Glassmorphic bento surface (`backdrop-blur-lg`) |
| `--accent-cyan` | `#00F2FE` | Primary interactive glow, telemetry, active states |
| `--accent-violet` | `#6366F1` | Secondary electric violet gradient & highlight |
| `--border-glass` | `rgba(255, 255, 255, 0.09)` | Hairline crisp glass border |
| `--text-primary` | `#F1F5F9` | High-contrast headings and body |
| `--text-muted` | `#94A3B8` | Secondary labels & metadata |

- **Light Mode Parity**: Toggling `.dark` off switches seamlessly to `#F8FAFC` canvas with frosted `rgba(255, 255, 255, 0.78)` surfaces, `#0284C7` cyan-blue, and `#4F46E5` violet accents preserving WCAG AA/AAA contrast.

## 4. Responsive Breakpoints
- `sm`: `640px` — Single-column touch-optimized Bento stack; mobile drawer nav; automatic Canvas battery pause option.
- `md`: `768px` — 2-column hybrid Bento grid.
- `lg`: `1024px` — Full 12-column architectural Bento layout with side-by-side Hero + 3D Sandbox.
- `xl`: `1280px` — Expanded telemetry spacing and max-width `1320px` editorial container.

## 5. Error-Boundary & Resilience Policy
- Every interactive canvas, lab experiment, and terminal module MUST be isolated inside `<ErrorBoundary />` (`components/ui/error-boundary.tsx`) so a graphics or runtime fault never crashes the page.
- Root route errors are caught by `app/error.tsx`; missing routes render `app/not-found.tsx`.
- Contact submissions target `/api/contact` with strict server validation and persist an encrypted-safe confirmation receipt in `localStorage` as an offline/static fallback.

## 6. Performance & Canvas Governance
- Pause `requestAnimationFrame` loops automatically when:
  1. The canvas leaves the viewport (`IntersectionObserver`).
  2. The document tab is hidden (`document.visibilityState === "hidden"`).
  3. `prefers-reduced-motion: reduce` is enabled (render a crisp static frame).
  4. Mobile battery-saver pause mode is toggled.
- Cap `devicePixelRatio` at `2` to prevent excessive GPU fill-rate on 3x mobile displays.
