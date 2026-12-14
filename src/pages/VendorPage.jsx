import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { recordRecentVendor } from '../services/recent.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const { user } = useAuth()

  useEffect(() => {
    if (!user || !vendor) return
    recordRecentVendor(user.uid, vendor).catch((err) =>
      console.error('Failed to record recent vendor:', err),
    )
  }, [user, vendor])

  if (loading) return <Loading />
  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    )
  }

  if (!vendor) {
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    )
  }

  const items = menu.map((item) => ({
    ...item,
    vendorId: vendor.id,
    vendorName: vendor.name,
  }))

  return (
    <section className="page">
      <p>
        <Link to="/" className="back-link">
          ← All vendors
        </Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <MenuList items={items} />
    </section>
  )
}

export default VendorPage