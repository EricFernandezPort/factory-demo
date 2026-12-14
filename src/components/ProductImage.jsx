import { useState } from 'react'
import { productImage, productImageAlt, PLACEHOLDER_IMAGE } from '../services/catalog/index.js'

// Product photo with a fixed 4:3 box (no layout shift) and a placeholder if the file is missing or fails to load.
// Alt text is the photo's own description, or the product name when the placeholder is shown.
export default function ProductImage({ product, className = '' }) {
  const [failed, setFailed] = useState(false)
  const src = failed ? PLACEHOLDER_IMAGE : productImage(product)
  const alt = failed || !product.image ? `${product.name} (no photo available)` : productImageAlt(product) || product.name
  return (
    <img
      className={`product-img ${className}`.trim()}
      src={`${import.meta.env.BASE_URL}${src}`}
      alt={alt}
      width="600"
      height="450"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
