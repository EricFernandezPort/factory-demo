# Factory Demo Shop

A tiny local e-commerce app used as the target repo for a Port factory line demo.

- 16 hardcoded products, one permanent user (Alex Rivera), a cart pre-loaded with 2 items
- Flat shipping of $7.99 (the free-shipping tracker is the feature the factory line will add)

## Run

```
npm install
npm run dev   # http://localhost:5173, hot reloads on every change in src/
```

## Follow main (demo mode)

`npm run dev:sync` runs Vite and polls `origin/main` every 5s. When the factory line merges a PR,
the working tree fast-forwards and the browser hot-reloads. Needs a clean tree on `main`
(untracked files are fine). Tune with `SYNC_INTERVAL_MS` and `SYNC_BRANCH`.
