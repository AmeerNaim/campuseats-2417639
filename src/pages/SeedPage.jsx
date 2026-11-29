import { useState } from 'react'
import { seedDemoData } from '../services/vendors.js'

function SeedPage() {
  const [message, setMessage] = useState('')

  async function handleSeed() {
    setMessage('Seeding...')
    try {
      const res = await fetch('/api/vendors.json')
      const vendors = await res.json()
      await seedDemoData(vendors)
      setMessage(`Done: ${vendors.length} vendors written to Firestore.`)
    } catch (err) {
      setMessage(`Failed: ${err.message}`)
    }
  }

  return (
    <section className="page">
      <div className="card" style={{ maxWidth: '480px', margin: '0 auto' }}>
        <h2 className="section-title">Seed Firestore</h2>
        <p className="muted">
          Click below once to copy vendors and menus from vendors.json into Firestore.
        </p>
        <button type="button" className="btn" onClick={handleSeed}>
          Load demo data
        </button>
        {message && (
          <p style={{ marginTop: '1rem', fontWeight: 600 }}>{message}</p>
        )}
      </div>
    </section>
  )
}

export default SeedPage