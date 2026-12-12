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

From the repo root:

```bash
npm install
npm run dev      # http://localhost:2912
npm run build
npm run lint
```

On npm 11+, **esbuild** and **@parcel/watcher** install scripts are allowlisted in root `package.json` (`allowScripts`). If npm warns about new install scripts after a dependency update, run `npm install-scripts approve <pkg>`.

## Client ↔ server (later)

- Dev proxy: `/api` → `http://localhost:3001` (see `client/vite.config.ts`)
- Optional env: `VITE_API_URL` for production API base URL
- Wire `src/api/*.ts` to `apiClient()` when `server/` is implemented