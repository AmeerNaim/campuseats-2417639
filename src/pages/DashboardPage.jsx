import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMyVendor, setVendorOpen } from '../services/vendors.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'

export default function DashboardPage() {
  const { user } = useAuth()
  const { data: vendor, loading } = useSubscription(subscribeToMyVendor, [
    user?.uid,
  ])

  if (loading) return <Loading />

  if (!vendor) {
    return (
      <p className="muted">
        No shop is linked to your account yet. Contact an admin if your
        application was approved.
      </p>
    )
  }

  return (
    <section>
      <div className="card row">
        <div>
          <h2>{vendor.name}</h2>
          <p className="muted">
            {vendor.location} · {vendor.openHours}
          </p>
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => setVendorOpen(vendor.id, !vendor.isOpen)}
        >
          {vendor.isOpen ? 'Status: Open (Close shop)' : 'Status: Closed (Open shop)'}
        </button>
      </div>

      <VendorOrders vendorId={vendor.id} />
      <MenuManager vendorId={vendor.id} />
    </section>
  )
}