import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'
import { subscribeToRecent } from '../services/recent.js'
import { updateRecentList } from '../features.js'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function HomePage() {
  const { vendors, loading, error, reload } = useVendors()
  const { user } = useAuth()
  const [recentVendors, setRecentVendors] = useState([])

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToRecent(
      user.uid,
      (items) => setRecentVendors(items),
      (err) => console.error('Recent listener error:', err),
    )
    return unsubscribe
  }, [user])

  const displayedRecent = useMemo(() => {
    if (!user) return []
    return [...recentVendors]
      .reverse()
      .reduce((acc, item) => updateRecentList(acc, item, 5), [])
  }, [user, recentVendors])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <section className="page">
      {displayedRecent.length > 0 && (
        <div className="recent-section" style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">Recently Viewed</h2>
          <div className="grid">
            {displayedRecent.map((recent) => (
              <Link
                key={recent.id}
                to={`/vendor/${recent.id}`}
                className="card"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <strong>{recent.name}</strong>
                <p className="muted" style={{ marginBottom: 0, marginTop: '0.25rem' }}>
                  {recent.location}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <h2 className="section-title">Today&apos;s Vendors</h2>
      <div className="grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  )
}