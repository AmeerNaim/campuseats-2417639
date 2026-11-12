import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useVendors } from '../hooks/useVendors.js'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function VendorPage() {
  const { id } = useParams()
  const { vendors, loading, error } = useVendors()
  const { addToCart } = useCart()
  const { user } = useAuth()

  const vendor = vendors.find((v) => v.id === id)

  // Personal Feature 9: Track recently viewed vendors per signed-in user
  useEffect(() => {
    if (!user || !vendor) return
    const key = `ce-recent-${user.uid}`
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    const filtered = saved.filter((item) => item.id !== vendor.id)
    const updated = [
      { id: vendor.id, name: vendor.name, location: vendor.location },
      ...filtered,
    ].slice(0, 5)
    localStorage.setItem(key, JSON.stringify(updated))
  }, [user, vendor])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  if (!vendor) {
    return (
      <section className="page">
        <h2>Vendor not found</h2>
        <p className="muted">We could not find a shop with ID "{id}".</p>
        <Link to="/" className="btn">Back to Vendors</Link>
      </section>
    )
  }

  return (
    <section className="page">
      <Link to="/" className="back-link">← All Vendors</Link>
      <h2>{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · Open: {vendor.openHours}
      </p>

      <div className="grid">
        {vendor.menu.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onAdd={() => addToCart(item, vendor)}
          />
        ))}
      </div>
    </section>
  )
}