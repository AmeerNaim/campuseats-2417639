import { Link } from 'react-router-dom'

export default function VendorCard({ vendor }) {
  const isOpen = vendor.isOpen !== false

  return (
    <article className="card">
      <h3>{vendor.name}</h3>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <span className={isOpen ? 'status-open' : 'status-closed'}>
        {isOpen ? 'Open' : 'Closed'}
      </span>
      <Link to={`/vendor/${vendor.id}`} className="btn">
        View Menu
      </Link>
    </article>
  )
}