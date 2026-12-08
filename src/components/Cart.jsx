import { lineItems, subtotal, shipping, total, setQty, money } from '../cart.js'

export default function Cart({ cart, setCart }) {
  const items = lineItems(cart)

  return (
    <aside className="cart" id="cart">
      <h2>Your cart</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}
      {items.map(({ product, qty, total: lineTotal }) => (
        <div className="line" key={product.id}>
          <span>
            {product.emoji} {product.name}
          </span>
          <span className="qty">
            <button onClick={() => setCart(setQty(cart, product.id, qty - 1))}>−</button>
            {qty}
            <button onClick={() => setCart(setQty(cart, product.id, qty + 1))}>+</button>
          </span>
          <span>{money(lineTotal)}</span>
        </div>
      ))}
      <hr />
      <div className="row"><span>Subtotal</span><span>{money(subtotal(cart))}</span></div>
      <div className="row"><span>Shipping</span><span>{money(shipping(cart))}</span></div>
      <div className="row total"><span>Total</span><span>{money(total(cart))}</span></div>
    </aside>
  )
}
