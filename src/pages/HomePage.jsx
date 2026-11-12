import { Link } from 'react-router-dom'
import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function HomePage() {
  const { vendors, loading, error } = useVendors()
  const { user } = useAuth()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const recentVendors = user
    ? JSON.parse(localStorage.getItem(`ce-recent-${user.uid}`) || '[]')
    : []

  return (
    <section className="page">
      {user && recentVendors.length > 0 && (
        <div className="recent-section" style={{ marginBottom: '2rem' }}>
          <h3>Recently Viewed</h3>
          <div className="grid">
            {recentVendors.map((recent) => (
              <Link
                key={recent.id}
                to={`/vendor/${recent.id}`}
                className="card"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <strong>{recent.name}</strong>
                <p className="muted">{recent.location}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <h2>Today&apos;s Vendors</h2>
      <div className="grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  )
}