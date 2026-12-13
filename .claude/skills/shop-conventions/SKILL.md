---
name: shop-conventions
description: Code conventions for the factory-demo shop app. Use in the Build stage.
---

- The app is split into services under `src/services/<name>/`: `profile` (tier 0), `catalog`, `cart` and `pricing`.
  Business logic lives there and is covered by the tests next to it (run with `npm test`).
  Pricing, shipping and the free-shipping rules are in `src/services/pricing/`; cart operations are in `src/services/cart/`.
- Import a service only through its `index.js`, from the UI and from other services. `src/services/boundaries.test.js` fails otherwise.
  A new cross-service import must be a real dependency: update the graph in that test, the service README and `catalog/port-shop.json`.
- Components in `src/components/` only render; they call service functions and never re-implement pricing.
- UI follows the Port design system: use the tokens in `src/design/tokens.css` (`var(--anchor-...)`), the primitives in `src/design/`, 14px body text, weight 500 for headings and buttons, black primary action, borders instead of shadows, no emoji.
- Constants used by more than one place (prices, shipping, thresholds) are defined once and imported. Never duplicate a number.
- Money is formatted with `money()` from `src/services/pricing/index.js`.
- Keep changes minimal and match existing style. No new dependencies without need.
