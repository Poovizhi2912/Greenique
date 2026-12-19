# Greenique (GreenShop)

Monorepo layout for the Greenique storefront. The React client lives in `client/`; add the API in `server/` when you are ready.

## Project structure

```
GreenShop/
├── client/                 # Vite + React storefront
│   └── src/
├── server/                 # Express + MongoDB API
├── package.json            # Root build script for Vercel (repo root)
└── vercel.json             # Repo-root deploy (recommended on Vercel)
```

## Scripts

From `client/`:

```bash
npm install
npm run dev      # http://localhost:2912
npm run build
npm run lint
```

From repo root (same build as Vercel):

```bash
npm ci --prefix client --include=dev
npm run build
```

Production build output: **`dist/`** at repo root (Vite `outDir` in `client/vite.config.ts`).

### Vercel

Clear **Install / Build / Output** overrides in the dashboard so `vercel.json` applies.

| Root Directory | Config | Install | Output |
|----------------|--------|---------|--------|
| **empty** (repo root) | `/vercel.json` | `npm ci --prefix client --include=dev` | **`dist`** |
| **`client`** | `client/vercel.json` | `npm ci --include=dev` | **`dist`** — set Vite `outDir` to `"dist"` if you use this mode |

`--include=dev` is required so **TypeScript** and **Vite** install on Vercel (`tsc: command not found` means devDependencies were skipped).

The `cache-dir` npm warning is harmless.

On npm 11+, **esbuild** and **@parcel/watcher** install scripts are allowlisted in `client/package.json` (`allowScripts`).

## Server (auth API)

From `server/`:

```bash
cp .env.example .env   # set MONGODB_URI and JWT_SECRET
npm install
npm run dev            # http://localhost:3001
```

Auth routes (mounted under `/api`):

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Create account (`firstName`, `lastName`, `email`, `password`) |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Clear session cookie |
| GET | `/api/auth/me` | Current user (JWT in `httpOnly` cookie) |

Cart routes (require sign-in cookie):

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/cart` | Load saved cart for the user |
| PUT | `/api/cart` | Replace cart items (`{ items: [...] }`) |
| POST | `/api/cart/items` | Add or increment one item |
| PATCH | `/api/cart/items/:id` | Set quantity (`{ quantity }`, `0` removes) |
| DELETE | `/api/cart/items/:id` | Remove line item |
| POST | `/api/cart/coupon` | Apply coupon (demo: `GREEN10`) |

## Client ↔ server

- Dev proxy: `/api` → `http://localhost:3001` (see `client/vite.config.ts`)
- Optional env: `VITE_API_URL` for production API base URL
- Auth client: `client/src/api/auth.ts`