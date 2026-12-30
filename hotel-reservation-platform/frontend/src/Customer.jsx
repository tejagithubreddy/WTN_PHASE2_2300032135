import { useEffect, useState } from 'react'
import { api } from './App.jsx'

const day = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString('en-CA')
const json = (body) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

export default function Customer({ name, onLogout }) {
  const [hotels, setHotels] = useState([])
  const [reviews, setReviews] = useState([])
  const [mine, setMine] = useState([])
  const [rooms, setRooms] = useState(null)
  const [query, setQuery] = useState({ hotelId: '', checkIn: day(0), checkOut: day(2) })
  const [phone, setPhone] = useState('')
  const [review, setReview] = useState({ hotelId: '', rating: 5, comment: '' })
  const [message, setMessage] = useState('')

  const load = async () => {
    setHotels(await api('/api/hotels'))
    setReviews(await api('/api/reviews'))
    setMine(await api('/api/my/bookings'))
  }
  useEffect(() => { load().catch((e) => setMessage(e.message)) }, [])

  const run = async (action) => {
    try { setMessage(await action()); await load() } catch (e) { setMessage(e.message) }
  }
  const search = (e) => {
    e.preventDefault()
    run(async () => {
      setRooms(await api(`/api/my/available?${new URLSearchParams(query)}`))
      return ''
    })
  }
  const book = (roomNumber) => run(async () => {
    if (!/^[0-9+ \-]{7,15}$/.test(phone)) throw new Error('Enter your phone number first')
    const b = await api('/api/my/bookings', json({ guestName: name, phone, roomNumber, checkIn: query.checkIn, checkOut: query.checkOut }))
    setRooms(null)
    return `Reservation confirmed. Booking #${b.id}, room ${b.room.roomNumber} at ${b.room.hotel.name}, ${b.checkIn} to ${b.checkOut}, total ₹${Math.round(b.total)}`
  })
  const sendReview = (e) => {
    e.preventDefault()
    run(async () => {
      await api('/api/reviews', json(review))
      setReview({ ...review, comment: '' })
      return 'Thank you for your review'
    })
  }
  const hotelSelect = (state, set) => (
    <label>Hotel
      <select required value={state.hotelId} onChange={(e) => set({ ...state, hotelId: e.target.value })}>
        <option value="">Choose</option>
        {hotels.map((h) => <option key={h.id} value={h.id}>{h.name}, {h.city}</option>)}
      </select>
    </label>
  )
  const date = (key, label) => (
    <label>{label}<input type="date" required value={query[key]}
      onChange={(e) => { setQuery({ ...query, [key]: e.target.value }); setRooms(null) }} /></label>
  )

  return (
    <main>
      <header className="hero"><h1>Find your stay</h1><p>Welcome, {name}</p></header>
      <button onClick={onLogout}>Log out</button>
      <p role="status"><strong>{message}</strong></p>

      <h2>Search rooms</h2>
      <form onSubmit={search}>
        {hotelSelect(query, (q) => { setQuery(q); setRooms(null) })}
        {date('checkIn', 'Check-in')}
        {date('checkOut', 'Check-out')}
        <label>Your phone<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
        <button>Search</button>
      </form>
      {rooms && (rooms.length === 0 ? <p>No rooms free for these dates.</p> :
        <ul>{rooms.map((r) => <li key={r.roomNumber}>{r.type} room {r.roomNumber}, ₹{r.rate} a night plus 12% tax{' '}
          <button onClick={() => book(r.roomNumber)}>Book</button></li>)}</ul>)}

      <h2>My bookings</h2>
      {mine.length === 0 && <p>No bookings yet.</p>}
      <ul>{mine.map((b) => <li key={b.id}>#{b.id} {b.room.hotel?.name}, room {b.room.roomNumber}, {b.checkIn} to {b.checkOut}, ₹{Math.round(b.total)}, {b.status.replace('_', ' ')}{' '}
        {b.status === 'BOOKED' && <button onClick={() => run(async () => {
          await api(`/api/my/bookings/${b.id}/cancel`, { method: 'PATCH' })
          return 'Booking cancelled'
        })}>Cancel booking</button>}</li>)}</ul>

      <h2>Reviews</h2>
      <form onSubmit={sendReview}>
        {hotelSelect(review, setReview)}
        <label>Rating (1 to 5)<input type="number" min="1" max="5" required value={review.rating}
          onChange={(e) => setReview({ ...review, rating: e.target.value })} /></label>
        <label>Comment<input required maxLength="500" value={review.comment}
          onChange={(e) => setReview({ ...review, comment: e.target.value })} /></label>
        <button>Post review</button>
      </form>
      <ul>{reviews.map((r) => <li key={r.id}>{hotels.find((h) => h.id === r.hotelId)?.name}: {'★'.repeat(r.rating)} {r.comment} ({r.customer})</li>)}</ul>
    </main>
  )
}
