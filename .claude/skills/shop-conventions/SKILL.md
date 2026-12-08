---
name: shop-conventions
description: Code conventions for the factory-demo shop app. Use in the Build stage.
---

- Pure cart/pricing logic lives in `src/cart.js` and is covered by `src/*.test.js` (run with `npm test`).
- Components in `src/components/` only render; they call functions from `cart.js` and never re-implement pricing.
- Constants used by more than one place (prices, shipping, thresholds) are defined once and imported. Never duplicate a number.
- Money is formatted with `money()` from `cart.js`.
- Keep changes minimal and match existing style. No new dependencies without need.
