import { useState } from 'react'
import App, { api, setAuth } from './App.jsx'
import Customer from './Customer.jsx'

export default function Login() {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState(null)
  const [error, setError] = useState('')
  const [signup, setSignup] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    try {
      if (signup) {
        setAuth()
        await api('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: user, password }) })
      }
      setAuth(user, password)
      setRole((await api('/api/me')).role)
      setPassword('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  if (role === 'CUSTOMER') return <Customer name={user} onLogout={() => { setAuth(); setRole(null); setSignup(false) }} />
  if (role) return <App role={role} onLogout={() => { setAuth(); setRole(null) }} />

  return (
    <main style={{ maxWidth: 560 }}>
      <header className="hero"><h1>Hotel Management System</h1><p>Where every stay feels like home</p></header>
      <form onSubmit={submit}>
        <label>Username<input required value={user} onChange={(e) => setUser(e.target.value)} /></label>
        <label>Password<input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button>{signup ? 'Create account' : 'Sign in'}</button>
      </form>
      <button onClick={() => setSignup(!signup)}>{signup ? 'I already have an account' : 'New customer? Register'}</button>
      <p role="alert">{error}</p>
    </main>
  )
}
