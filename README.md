# Greenique (GreenShop)

Monorepo layout for the Greenique storefront. The React client lives in `client/`; add the API in `server/` when you are ready.

## Project structure

```
GreenShop/
├── client/                 # Vite + React storefront
│   └── src/
│       ├── app/            # App shell
│       ├── api/            # HTTP layer (stubs → real backend later)
│       ├── data/           # Local catalog seed (products.ts)
│       ├── store/          # Zustand UI state
│       ├── types/          # Shared TypeScript types
│       ├── components/
│       ├── pages/
│       ├── assets/
│       └── styles/
├── server/                 # Reserved for future API
└── package.json            # npm workspaces (client today)
```

## Scripts

From `client/`:

```bash
npm install
npm run dev      # http://localhost:2912
npm run build
npm run lint
```

Production build output: `client/dist/`.

### Vercel

Use **repository root** as the Vercel project root (Root Directory **empty** / `.` — not `client`).

In **Project → Settings → Build & Development**:

- **Framework Preset**: Other (or leave default; root `vercel.json` sets `framework: null`)
- **Root Directory**: empty (repo root)
- **Build Command**: leave empty so `vercel.json` applies (`npm run build`)
- **Output Directory**: leave empty so `vercel.json` applies (`dist`), or set exactly **`dist`** — not `client/dist`

Vite writes to **`dist/`** at the repo root; dependencies install under `client/`.

On npm 11+, **esbuild** and **@parcel/watcher** install scripts are allowlisted in `client/package.json` (`allowScripts`).

## Client ↔ server (later)

- Dev proxy: `/api` → `http://localhost:3001` (see `client/vite.config.ts`)
- Optional env: `VITE_API_URL` for production API base URL
- Wire `src/api/*.ts` to `apiClient()` when `server/` is implemented