import { money } from '../cart.js'

export default function ProductGrid({ products, onAdd }) {
  return (
    <section className="grid">
      {products.map((p) => (
        <article className="card" key={p.id}>
          <div className="emoji">{p.emoji}</div>
          <h3>{p.name}</h3>
          <p>{money(p.price)}</p>
          <button onClick={() => onAdd(p.id)}>Add to cart</button>
        </article>
      ))}
    </section>
  )
}
