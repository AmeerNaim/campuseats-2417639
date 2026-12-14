import { memo } from 'react'
import { useCart } from '../hooks/useCart.js'

function MenuItemCard({ item, vendorId, onView, onAdd }) {
  const cartCtx = useCart()
  const handleAdd = onAdd || cartCtx?.addToCart

  return (
    <article
      className="card menu-card"
      onClick={() => onView && onView(item)}
    >
      <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button
        type="button"
        className="btn"
        disabled={!item.available}
        onClick={(e) => {
          e.stopPropagation()
          if (handleAdd) handleAdd(item, vendorId)
        }}
      >
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)