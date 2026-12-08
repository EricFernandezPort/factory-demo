import { products } from './data/products.js'

export const SHIPPING_FLAT = 7.99

export function lineItems(cart) {
  return cart.map(({ productId, qty }) => {
    const product = products.find((p) => p.id === productId)
    return { product, qty, total: product.price * qty }
  })
}

export function subtotal(cart) {
  return lineItems(cart).reduce((sum, l) => sum + l.total, 0)
}

export function shipping(cart) {
  return cart.length === 0 ? 0 : SHIPPING_FLAT
}

export function total(cart) {
  return subtotal(cart) + shipping(cart)
}

export function addToCart(cart, productId) {
  const found = cart.find((l) => l.productId === productId)
  if (found) return cart.map((l) => (l.productId === productId ? { ...l, qty: l.qty + 1 } : l))
  return [...cart, { productId, qty: 1 }]
}

export function setQty(cart, productId, qty) {
  if (qty <= 0) return cart.filter((l) => l.productId !== productId)
  return cart.map((l) => (l.productId === productId ? { ...l, qty } : l))
}

export const money = (n) => `$${n.toFixed(2)}`
