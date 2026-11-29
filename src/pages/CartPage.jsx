import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CheckoutForm from '../components/CheckoutForm.jsx'

export default function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handlePlaceOrder(details) {
    setError('')
    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  if (cart.length === 0) {
    return (
      <section className="page">
        <h2 className="section-title">Your Cart</h2>
        <p className="muted">Your cart is empty.</p>
        <Link to="/" className="btn" style={{ maxWidth: '220px' }}>
          Browse Vendors
        </Link>
      </section>
    )
  }

  return (
    <section className="page">
      <h2 className="section-title">Your Cart</h2>

      <div className="grid">
        {cart.map(({ item, qty }) => (
          <div key={item.id} className="card">
            <h3>{item.name}</h3>
            <p className="muted">{item.vendorName}</p>
            <p className="price">
              RM {(item.price * qty).toFixed(2)} ({qty} × RM {item.price.toFixed(2)})
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-small btn-outline"
                onClick={() => changeQty(item.id, -1)}
              >
                -
              </button>
              <button
                type="button"
                className="btn btn-small btn-outline"
                onClick={() => changeQty(item.id, 1)}
              >
                +
              </button>
              <button
                type="button"
                className="link danger"
                style={{ marginLeft: 'auto' }}
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3>Total: RM {total.toFixed(2)}</h3>
      </div>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <CheckoutForm
        defaultName={user?.displayName ?? ''}
        onPlaceOrder={handlePlaceOrder}
      />
    </section>
  )
}