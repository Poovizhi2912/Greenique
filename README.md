# Greenique (GreenShop)

Monorepo layout for the Greenique storefront. The React client lives in `client/`; add the API in `server/` when you are ready.

## Project structure

```
GreenShop/
├── client/                 # Vite + React storefront
│   └── src/
├── server/                 # Reserved for future API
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

## Client ↔ server (later)

- Dev proxy: `/api` → `http://localhost:3001` (see `client/vite.config.ts`)
- Optional env: `VITE_API_URL` for production API base URL
- Wire `src/api/*.ts` to `apiClient()` when `server/` is implemented