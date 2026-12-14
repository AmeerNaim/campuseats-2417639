import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
} from '../services/vendors.js'
import { Loading } from './Status.jsx'

export default function MenuManager({ vendorId }) {
  const { data: items, loading } = useSubscription(
    subscribeToMenu,
    [vendorId],
    [],
  )
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleAdd(e) {
    e.preventDefault()
    const parsedPrice = parseFloat(price)
    if (!name.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      return setError('Enter a valid item name and price.')
    }
    setError('')
    setBusy(true)
    try {
      await addMenuItem(vendorId, { name: name.trim(), price: parsedPrice })
      setName('')
      setPrice('')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loading />

  return (
    <section className="dashboard-section">
      <h3>Menu items</h3>
      <form className="card form inline-form" onSubmit={handleAdd}>
        <input
          placeholder="Item name (e.g. Nasi Lemak)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          step="0.10"
          min="0.10"
          placeholder="Price (RM)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit" className="btn" disabled={busy}>
          {busy ? 'Adding...' : 'Add item'}
        </button>
      </form>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <p className="muted">No menu items yet.</p>
      ) : (
        <ul className="order-list">
          {items.map((item) => (
            <li key={item.id} className="card row">
              <div>
                <p className="cart-name">{item.name}</p>
                <p className="muted">RM {Number(item.price).toFixed(2)}</p>
              </div>
              <div className="row-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() =>
                    setItemAvailable(vendorId, item.id, !item.available)
                  }
                >
                  {item.available ? 'In stock' : 'Sold out'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() => deleteMenuItem(vendorId, item.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}