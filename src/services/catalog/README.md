# catalog-service

Products and categories: what the shop sells and what it costs.

| | |
|---|---|
| Team | Storefront |
| Tier | 2 (degraded browsing, checkout unaffected) |
| Public API | `listProducts()`, `getProduct(id)`, `listCategories()` from `index.js` |
| Depends on | nothing |
| Consumed by | `cart-service`, `pricing-service`, `shop-web` |
| Data | 16 hardcoded products in `products.js`. Prices are in dollars. |

Change the product list here only. Never copy a price into another service.
