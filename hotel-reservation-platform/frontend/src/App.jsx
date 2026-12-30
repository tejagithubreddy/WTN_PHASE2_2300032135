import { useEffect, useState } from 'react'
import { Dashboard, Rooms, Invoice, Gallery } from './Extras.jsx'

const day = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toLocaleDateString('en-CA') // yyyy-mm-dd, local time
}
const empty = { guestName: '', phone: '', roomNumber: 101, checkIn: day(0), checkOut: day(1) }

let authHeader = ''
export const setAuth = (user, password) => { authHeader = user ? 'Basic ' + btoa(`${user}:${password}`) : '' }

export async function api(url, options = {}) {
  const res = await fetch(url, { ...options, headers: { ...options.headers, Authorization: authHeader } })
  if (res.status === 401) throw new Error('Wrong username or password')
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Could not reach the server')
  return data
}

export default function App({ role, onLogout }) {
  const [rooms, setRooms] = useState([])
  const [bookings, setBookings] = useState([])
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [invoice, setInvoice] = useState(null)

  const load = async () => {
    setRooms(await api('/api/rooms'))
    setBookings(await api('/api/bookings'))
  }
  useEffect(() => { load().catch((e) => setMessage(e.message)) }, [])

  const run = async (action, success) => {
    try {
      await action()
      await load()
      setMessage(success)
    } catch (e) {
      setMessage(e.message)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    run(async () => {
      await api('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, roomNumber: Number(rooms.some((r) => r.roomNumber == form.roomNumber) ? form.roomNumber : rooms[0]?.roomNumber) })
      })
      setForm(empty)
    }, 'Room booked')
  }

  const change = (id, status) =>
    run(() => api(`/api/bookings/${id}?status=${status}`, { method: 'PATCH' }), 'Booking updated')

  const field = (key, label, type = 'text') => (
    <label>{label}
      <input type={type} required value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  )

  const days = Array.from({ length: 14 }, (_, i) => day(i))
  const stay = (room, d) => bookings.find((b) =>
    b.status !== 'CANCELLED' && b.room.roomNumber === room && b.checkIn <= d && d < b.checkOut)

  return (
    <main>
      <header className="hero"><h1>Hotel Management System</h1><p>Where every stay feels like home</p></header>
      <p>Signed in as {role === 'ADMIN' ? 'admin' : 'receptionist'} <button onClick={onLogout}>Log out</button></p>

      <Gallery />
      <Dashboard rooms={rooms} bookings={bookings} today={day(0)} />

      <h2>Next 14 days</h2>
      <div className="scroll"><table>
        <thead><tr><th>Room</th>{days.map((d) => <th key={d}>{d.slice(8)}/{d.slice(5, 7)}</th>)}</tr></thead>
        <tbody>{rooms.map((r) => (
          <tr key={r.roomNumber}>
            <th>{r.roomNumber} {r.type}</th>
            {days.map((d) => {
              const b = stay(r.roomNumber, d)
              return <td key={d} className={b?.status} title={b?.guestName}>{b?.guestName.slice(0, 4)}</td>
            })}
          </tr>
        ))}</tbody>
      </table></div>

      <h2>New booking</h2>
      <form onSubmit={submit}>
        {field('guestName', 'Guest name')}
        {field('phone', 'Phone', 'tel')}
        <label>Room
          <select value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}>
            {rooms.map((r) => <option key={r.roomNumber} value={r.roomNumber}>{r.roomNumber} {r.type}, ₹{r.rate}</option>)}
          </select>
        </label>
        {field('checkIn', 'Check-in', 'date')}
        {field('checkOut', 'Check-out', 'date')}
        <button>Book room</button>
      </form>
      <p role="status">{message}</p>

      <h2>Reservations</h2>
      <input className="search" placeholder="Search name, phone, room or status" value={search}
        onChange={(e) => setSearch(e.target.value)} />
      <div className="scroll"><table>
        <thead><tr><th>Guest</th><th>Room</th><th>Stay</th><th>Total with tax</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{bookings.filter((b) => `${b.guestName} ${b.phone} ${b.room.roomNumber} ${b.status.replace('_', ' ')}`
          .toLowerCase().includes(search.toLowerCase())).map((b) => (
          <tr key={b.id}>
            <td>{b.guestName}</td>
            <td>{b.room.roomNumber}</td>
            <td>{b.checkIn} to {b.checkOut}</td>
            <td>₹{Math.round(b.total).toLocaleString('en-IN')}</td>
            <td>{b.status.replace('_', ' ')}</td>
            <td>
              {b.status === 'BOOKED' && <>
                <button onClick={() => change(b.id, 'CHECKED_IN')}>Check in</button>
                <button onClick={() => change(b.id, 'CANCELLED')}>Cancel booking</button>
              </>}
              {b.status !== 'CANCELLED' && <button onClick={() => setInvoice(b)}>Invoice</button>}
              {b.status === 'CHECKED_IN' && <button onClick={() => change(b.id, 'CHECKED_OUT')}>Check out</button>}
            </td>
          </tr>
        ))}</tbody>
      </table></div>
      {invoice && <Invoice booking={invoice} onClose={() => setInvoice(null)} />}

      {role === 'ADMIN' && <Rooms rooms={rooms} api={api} run={run} />}
    </main>
  )
}
