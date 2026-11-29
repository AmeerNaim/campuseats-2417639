import { Link } from 'react-router-dom'
import { useMyOrders } from '../hooks/useMyOrders.js'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function OrdersPage() {
  const { orders, loading, error } = useMyOrders()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  if (orders.length === 0) {
    return (
      <section className="page">
        <h2 className="section-title">My orders</h2>
        <p className="muted">You have not placed any orders yet.</p>
        <Link to="/" className="btn" style={{ maxWidth: '220px' }}>
          Browse Vendors
        </Link>
      </section>
    )
  }

  return (
    <section className="page">
      <h2 className="section-title">My orders</h2>
      <p className="muted">Status updates appear here live.</p>

      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card" style={{ marginBottom: '1rem' }}>
            <p className="cart-name">
              <strong>
                {order.vendorName} · pickup {order.pickupTime}
              </strong>
            </p>
            <p className="muted" style={{ marginBottom: '0.25rem' }}>
              {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
            </p>
            <p className="muted" style={{ marginBottom: '0.5rem' }}>
              Placed{' '}
              {order.createdAt
                ? order.createdAt.toDate().toLocaleString('en-MY')
                : 'just now'}
            </p>
            <p className="price" style={{ fontWeight: 700, marginBottom: '0.75rem' }}>
              RM {order.total.toFixed(2)}
            </p>
            <OrderStatus status={order.status} />
            {order.status === 'Received' && <OrderActions order={order} />}
          </li>
        ))}
      </ul>
    </section>
  )
}