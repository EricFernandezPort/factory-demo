// catalog-service public API. Other code imports from here only, never from ./products.js.
import { products } from './products.js'

export const listProducts = () => products
export const getProduct = (id) => products.find((p) => p.id === id)
export const listCategories = () => [...new Set(products.map((p) => p.category))]
