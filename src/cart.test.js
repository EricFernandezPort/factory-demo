import test from 'node:test'
import assert from 'node:assert/strict'
import { subtotal, shipping, total, addToCart, setQty, SHIPPING_FLAT } from './cart.js'
import { initialCart } from './data/user.js'

test('starting cart subtotal', () => {
  assert.equal(subtotal(initialCart), 14.0 + 2 * 12.5)
})

test('shipping is flat when cart has items, zero when empty', () => {
  assert.equal(shipping(initialCart), SHIPPING_FLAT)
  assert.equal(shipping([]), 0)
})

test('total = subtotal + shipping', () => {
  assert.equal(total(initialCart), subtotal(initialCart) + SHIPPING_FLAT)
})

test('addToCart increments existing and appends new', () => {
  assert.equal(addToCart(initialCart, 6).find((l) => l.productId === 6).qty, 2)
  assert.equal(addToCart(initialCart, 1).length, 3)
})

test('setQty removes line at zero', () => {
  assert.equal(setQty(initialCart, 6, 0).some((l) => l.productId === 6), false)
})
