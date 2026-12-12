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

Deploy from **`client/`** only (this repo has `client/vercel.json`, no root `vercel.json`).

**Project → Settings → Build & Deployment**

| Setting | Value |
|---------|--------|
| **Root Directory** | `client` |
| **Install Command** | **must be empty** — not `npm install --prefix client` |
| **Build Command** | **empty** (uses `npm run build`) |
| **Output Directory** | **`dist`** |

If the log shows `Running "install" command: npm install --prefix client` and `client/client/package.json`, the **Install Command override** in the dashboard (or an old cached setting) is still set. Clear it, save, redeploy.

The `cache-dir` npm warning is harmless.

On npm 11+, **esbuild** and **@parcel/watcher** install scripts are allowlisted in `client/package.json` (`allowScripts`).

## Client ↔ server (later)

- Dev proxy: `/api` → `http://localhost:3001` (see `client/vite.config.ts`)
- Optional env: `VITE_API_URL` for production API base URL
- Wire `src/api/*.ts` to `apiClient()` when `server/` is implemented