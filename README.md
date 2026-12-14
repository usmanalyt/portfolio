# Usman Usman Abubakar — Full-Stack Portfolio

Personal engineering portfolio for **Usman Usman Abubakar** (*Full-Stack Software Engineer | Applied AI & IoT Systems*), crafted with a clean multi-language architecture combining **TypeScript**, **React.js**, **JavaScript**, **Python**, and **CSS**.

## Multi-Language Architecture

| Language | Role in Project | Key Locations |
| --- | --- | --- |
| **TypeScript & React.js (`.ts`, `.tsx`)** | Next.js 15 App Router, strict domain types, core page sections, SEO metadata, and Next.js `/api/contact` route | `app/`, `components/sections/`, `lib/portfolio-data.ts`, `types/` |
| **JavaScript & React.js (`.js`, `.jsx`)** | Interactive React `.jsx` UI controls (live project search, HSL accent picker, resume exporter, experience cards, scroll-up button) & ES2023 helper engine | `components/js/`, `lib/js/portfolio-helpers.js` |
| **Python (`.py`)** | Zero-dependency Python 3 REST API server, OWASP rate limiter & sanitizer, TF-IDF project/skill search engine, CLI audit tool, and unit tests | `backend/` |
| **CSS (`.css`)** | Modular Bedimcode Kai HSL design tokens, layout & timeline rails, reusable component styles, reduced-motion animations, and executive `@media print` resume stylesheet | `styles/`, `app/globals.css` |

## Running the Frontend (Next.js 15 + React 19)

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification

```powershell
npm run typecheck
npm run lint
npm run build
```

## Running the Python Backend, CLI & Tests

No third-party Python packages are required (standard Python 3.10+):

```powershell
# Run Python unit tests
python -m unittest backend/test_portfolio.py

# Audit portfolio data integrity or search skills/projects via CLI
python -m backend.cli --audit
python -m backend.cli --search "TypeScript Prisma"

# Start local Python REST API on http://127.0.0.1:8000
python -m backend.server
```
