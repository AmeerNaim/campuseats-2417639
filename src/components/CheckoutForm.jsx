import { useState } from 'react'

export default function CheckoutForm({ defaultName = '', onPlaceOrder }) {
  const [name, setName] = useState(defaultName)
  const [mahallah, setMahallah] = useState('Mahallah Uthman')
  const [pickupTime, setPickupTime] = useState('12:30')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) return
    setSubmitting(true)
    try {
      await onPlaceOrder({
        name: name.trim(),
        mahallah,
        pickupTime,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
      <h3>Checkout Details</h3>

      <label htmlFor="student-name">Student Name</label>
      <input
        id="student-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label htmlFor="mahallah">Mahallah / Delivery Point</label>
      <select
        id="mahallah"
        value={mahallah}
        onChange={(e) => setMahallah(e.target.value)}
      >
        <option value="Mahallah Uthman">Mahallah Uthman</option>
        <option value="Mahallah Ali">Mahallah Ali</option>
        <option value="Mahallah Faruq">Mahallah Faruq</option>
        <option value="Mahallah Siddiq">Mahallah Siddiq</option>
        <option value="Mahallah Aminah">Mahallah Aminah</option>
        <option value="Mahallah Asiah">Mahallah Asiah</option>
        <option value="KICT Courtyard">KICT Courtyard</option>
      </select>

      <label htmlFor="pickup-time">Pickup Time</label>
      <input
        id="pickup-time"
        type="time"
        value={pickupTime}
        onChange={(e) => setPickupTime(e.target.value)}
        required
      />

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? 'Placing order...' : 'Place order'}
      </button>
    </form>
  )
}