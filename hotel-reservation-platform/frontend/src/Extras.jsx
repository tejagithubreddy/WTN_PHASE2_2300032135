import { useEffect, useState } from 'react'

const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

export function Dashboard({ rooms, bookings, today }) {
  const occupied = bookings.filter((b) => b.status === 'CHECKED_IN').length
  const stats = [
    ['Occupancy', rooms.length ? Math.round((occupied / rooms.length) * 100) + '%' : '0%'],
    ['Arrivals due today', bookings.filter((b) => b.status === 'BOOKED' && b.checkIn === today).length],
    ['Departures due', bookings.filter((b) => b.status === 'CHECKED_IN' && b.checkOut <= today).length],
    ['Revenue (checked out)', money(bookings.filter((b) => b.status === 'CHECKED_OUT').reduce((s, b) => s + b.total, 0))]
  ]
  return (
    <div className="stats">
      {stats.map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}
    </div>
  )
}

export function Invoice({ booking: b, onClose }) {
  return (
    <div className="invoice">
      <h2>Hotel Management System: Invoice #{b.id}</h2>
      <p>{b.guestName}, {b.phone}</p>
      <p>Room {b.room.roomNumber} ({b.room.type}), {b.checkIn} to {b.checkOut}</p>
      <p>Room charge: {money(b.total / 1.12)}<br />Tax (12%): {money(b.total - b.total / 1.12)}<br />
        <strong>Total: {money(b.total)}</strong></p>
      <button onClick={() => window.print()}>Print</button>
      <button onClick={onClose}>Close</button>
    </div>
  )
}

export function Rooms({ rooms, api, run }) {
  const [form, setForm] = useState({ roomNumber: '', type: '', rate: '', hotelId: '' })
  const [hotels, setHotels] = useState([])
  const [hotel, setHotel] = useState({ name: '', city: '' })
  const loadHotels = () => api('/api/hotels').then(setHotels)
  useEffect(() => { loadHotels().catch(() => {}) }, [])
  const saveHotel = (e) => {
    e.preventDefault()
    run(async () => {
      await api('/api/hotels', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(hotel) })
      setHotel({ name: '', city: '' })
      await loadHotels()
    }, 'Hotel saved')
  }
  const submit = (e) => {
    e.preventDefault()
    run(() => api('/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    }), 'Room saved')
  }
  const input = (key, label, type) => (
    <label>{label}
      <input required type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  )
  return (
    <section>
      <h2>Manage hotels</h2>
      <form onSubmit={saveHotel}>
        <label>Hotel name<input required value={hotel.name} onChange={(e) => setHotel({ ...hotel, name: e.target.value })} /></label>
        <label>City<input required value={hotel.city} onChange={(e) => setHotel({ ...hotel, city: e.target.value })} /></label>
        <button>Save hotel</button>
      </form>
      <ul>{hotels.map((h) => <li key={h.id}>{h.name}, {h.city} <button onClick={() => setHotel(h)}>Edit</button></li>)}</ul>
      <h2>Manage rooms</h2>
      <form onSubmit={submit}>
        {input('roomNumber', 'Room number', 'number')}
        {input('type', 'Type', 'text')}
        {input('rate', 'Rate per night', 'number')}
        <label>Hotel
          <select required value={form.hotelId} onChange={(e) => setForm({ ...form, hotelId: e.target.value })}>
            <option value="">Choose</option>
            {hotels.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </label>
        <button>Save room</button>
      </form>
      <ul>{rooms.map((r) => (
        <li key={r.roomNumber}>{r.hotel?.name}: {r.roomNumber} {r.type}, {money(r.rate)}{' '}
          <button onClick={() => setForm({ ...r, hotelId: r.hotel?.id ?? '' })}>Edit</button>
          <button onClick={() => run(() => api(`/api/rooms/${r.roomNumber}`, { method: 'DELETE' }), 'Room deleted')}>Delete</button>
        </li>
      ))}</ul>
    </section>
  )
}

export function Gallery() {
  const cards = [
    ['standard', 'Standard', 'Calm and comfortable'],
    ['deluxe', 'Deluxe', 'More space, more ease'],
    ['suite', 'Suite', 'Our finest stay']
  ]
  return (
    <div className="gallery">
      {cards.map(([key, name, line]) => (
        <figure key={key} className={key}>
          <figcaption><strong>{name}</strong>{line}</figcaption>
        </figure>
      ))}
    </div>
  )
}
