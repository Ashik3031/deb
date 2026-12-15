# DebZero — Premium UAE Debt Advisory & Financial Wellness Platform

> **Your Debt Doesn't Define Your Future.**

DebZero is a full-stack fintech web platform and mobile-first installable Progressive Web Application (PWA) built for debt advisory and financial wellness in the United Arab Emirates.

## Architecture

- **Frontend (`frontend/`)**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, customized DebZero UI component system, Framer Motion, GSAP ScrollTrigger, Three.js / React Three Fiber (lazy-loaded desktop 3D hero with lightweight mobile/reduced-motion fallback), and PWA manifest + service worker.
- **Backend (`backend/`)**: Node.js, Express 5, TypeScript, Mongoose + MongoDB schemas (`User`, `AdvisoryCase`, `Enquiry`, `Notification`, plus Phase 2/Admin schemas `DocumentRequirement`, `PaymentRecord`, `Invoice`, `AuditLog`), Zod server-side validation, bcrypt password hashing, JWT HTTP-only cookie authentication, Helmet, CORS, and rate limiting.

## Quick Start

### 1. Environment Files
Copy `.env.example` in each workspace if customizing settings:
- `backend/.env` (`MONGODB_URI`, `JWT_SECRET`, `PORT`, `FRONTEND_ORIGIN`)
- `frontend/.env.local` (`NEXT_PUBLIC_API_URL`)

> **Local Development Persistence**: When `MONGODB_URI` is reachable, the API uses MongoDB via Mongoose automatically. If MongoDB is not running locally in development, the API gracefully persists data to `backend/.data/debzero-dev.json` so you can test registration, login, advisory requests, messaging, and notifications immediately.

### 2. Run Development Servers
```bash
npm run dev:backend
npm run dev:frontend
```
- Backend API: `http://localhost:4000` (`/api/health`)
- Frontend App: `http://localhost:3000` (proxies `/api/*` to backend via Next.js rewrites)

### 3. Production Build
```bash
npm run build
```

## Security & PWA Notes
- Customer sessions use `httpOnly`, `sameSite: lax` cookies (`debzero_session`) and bcrypt password hashing.
- `frontend/public/sw.js` caches only public static icons and `/offline`. All `/api/*`, `/portal/*`, `/login`, and `/register` routes are explicitly excluded from service-worker caching so sensitive customer financial records are never stored offline.
