import { money } from '../services/pricing/index.js'
import Button from '../design/Button.jsx'
import Label from '../design/Label.jsx'

// One hue per category. Hues come from the design system's categorical palette.
const CATEGORY_HUE = {
  Bags: 'purple',
  Drinkware: 'turquoise',
  Audio: 'ocean-blue',
  Home: 'orange',
  Stationery: 'yellow',
  Apparel: 'pink',
  Fitness: 'green',
  Tech: 'blue',
  Accessories: 'brown',
}

// Placeholder art until real product images exist: the name's initials on the category tint.
const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

export default function ProductGrid({ products, onAdd }) {
  return (
    <section>
      <div className="section-head">
        <h2>Products</h2>
        <p>{products.length} items</p>
      </div>
      <div className="grid">
        {products.map((p) => {
          const hue = CATEGORY_HUE[p.category] ?? 'grey'
          return (
            <article className="ds-card card" key={p.id}>
              <div className="tile" aria-hidden="true" style={{ background: `var(--anchor-${hue}-low)`, color: `var(--anchor-${hue}-high)` }}>
                {initials(p.name)}
              </div>
              <div className="card-body">
                <Label hue={hue}>{p.category}</Label>
                <h3 title={p.name}>{p.name}</h3>
                <p className="price">{money(p.price)}</p>
              </div>
              <Button variant="contained" onClick={() => onAdd(p.id)}>
                Add to cart
              </Button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
