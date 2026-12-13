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

## Previews and parallel demos

`main` is the baseline and never changes (it's locked). Each work item gets its own copy of the app, so many people
can run the factory line at once:

```
main
 └─ release/wi-XXXX   created from main for each work item; the release stage merges into it
     └─ factory/wi-XXXX → PR into release/wi-XXXX
```

`.github/workflows/pr-preview.yml` does the work:

- A PR from `factory/wi-XXXX` into `main` is retargeted to `release/wi-XXXX` (created from `main` if needed).
- Every PR is built and published at `https://port-demo.github.io/factory-demo/pr-<number>/`. The link is posted on
  the PR and reported to the Port work item as the `preview_url` artifact (or as progress, if the stage's schema
  doesn't allow `preview_url`).
- Every push to `release/wi-XXXX` is published at `https://port-demo.github.io/factory-demo/release-wi-XXXX/`.

`demo-reset` with a work item cleans up only that work item. Without one, it cleans up every work item.
