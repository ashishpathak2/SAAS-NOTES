import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await login(email, password)
      navigate('/notes')
    } catch (err) {
      console.error(err)
      setError(err.body?.message || 'Login failed')
    }
  }

  return (
    <div className="page center">
      <div className="card">
        <h2>Sign in</h2>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email" />
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="password" />
          <button type="submit">Login</button>
          {error && <p className="error">{error}</p>}
        </form>

        <p style={{marginTop:12,fontSize:14}}>Use seeded accounts: <b>admin@acme.test</b> / <b>user@acme.test</b> or <b>admin@globex.test</b> / <b>user@globex.test</b> (password: <code>password</code>)</p>
      </div>
    </div>
  )
}
