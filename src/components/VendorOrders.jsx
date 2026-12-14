import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToVendorOrders, updateOrderStatus } from '../services/orders.js'
import { Loading } from './Status.jsx'

const STATUSES = ['Received', 'Preparing', 'Ready', 'Completed']

export default function VendorOrders({ vendorId }) {
  const { data: orders, loading } = useSubscription(
    subscribeToVendorOrders,
    [vendorId],
    [],
  )

  if (loading) return <Loading />

  return (
    <section className="dashboard-section">
      <h3>Incoming orders</h3>
      {orders.length === 0 ? (
        <p className="muted">No orders yet.</p>
      ) : (
        <ul className="order-list">
          {orders.map((o) => {
            const current = o.status?.trim()
            const normalized = current === 'Pending' ? 'Received' : current
            const idx = STATUSES.indexOf(normalized)
            const nextStatus =
              idx >= 0 && idx < STATUSES.length - 1 ? STATUSES[idx + 1] : null

            return (
              <li key={o.id} className="card">
                <div className="row">
                  <div>
                    <p className="cart-name">
                      {o.studentName || 'Student'}
                      {o.mahallah ? ` · ${o.mahallah}` : ''} (Pickup:{' '}
                      {o.pickupTime})
                    </p>
                    <p className="muted">
                      {o.items
                        ?.map((i) => `${i.qty}× ${i.name}`)
                        .join(', ')}{' '}
                      — RM {Number(o.total).toFixed(2)}
                    </p>
                  </div>
                  <div className="row-actions">
                    <span className="badge">{o.status}</span>
                    {nextStatus && (
                      <button
                        type="button"
                        className="btn btn-small"
                        onClick={() => updateOrderStatus(o.id, nextStatus)}
                      >
                        Mark {nextStatus}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}