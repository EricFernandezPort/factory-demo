import { useState } from 'react'
import { products } from './data/products.js'
import { user, initialCart } from './data/user.js'
import { addToCart, FREE_SHIPPING_THRESHOLD, money } from './cart.js'
import PortGlyph from './design/PortGlyph.jsx'
import Button from './design/Button.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import Cart from './components/Cart.jsx'
import LiveBadge from './components/LiveBadge.jsx'

export default function App() {
  const [cart, setCart] = useState(initialCart)
  const count = cart.reduce((n, l) => n + l.qty, 0)

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <h1>
            <PortGlyph size={28} />
            Port Shop
          </h1>
          <LiveBadge />
        </div>
        <div className="header-actions">
          <span className="user-chip">
            <span className="avatar" aria-hidden="true">{user.name[0]}</span>
            <span className="user-name">{user.name}</span>
          </span>
          <a className="cart-link" href="#cart">
            <Button size="small">
              Cart <span className="counter">{count}</span>
            </Button>
          </a>
        </div>
      </header>
      <p className="promo">
        Free shipping on orders over <strong>{money(FREE_SHIPPING_THRESHOLD)}</strong>
      </p>
      <main className="layout">
        <ProductGrid products={products} onAdd={(id) => setCart((c) => addToCart(c, id))} />
        <Cart cart={cart} setCart={setCart} />
      </main>
    </div>
  )
}
