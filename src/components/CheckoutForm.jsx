import { useState } from 'react'
import { validateCheckout } from '../validation.js'

export default function CheckoutForm({ defaultName = '', onPlaceOrder }) {
  const [name, setName] = useState(defaultName)
  const [mahallah, setMahallah] = useState('Mahallah Uthman')
  const [pickupTime, setPickupTime] = useState('12:30')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateCheckout({ name, mahallah, pickupTime })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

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
      {errors.name && <p className="error">{errors.name}</p>}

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
      {errors.mahallah && <p className="error">{errors.mahallah}</p>}

      <label htmlFor="pickup-time">Pickup Time</label>
      <input
        id="pickup-time"
        type="time"
        value={pickupTime}
        onChange={(e) => setPickupTime(e.target.value)}
        required
      />
      {errors.pickupTime && <p className="error">{errors.pickupTime}</p>}

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? 'Placing order...' : 'Place order'}
      </button>
    </form>
  )
}