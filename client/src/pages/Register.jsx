
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../lib/api'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (event) => {
    event.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await apiFetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Registration successful! You can now login.')
        setName('')
        setEmail('')
        setPassword('')
      } else {
        setMessage(data.message || 'Registration failed.')
      }
    } catch {
      setMessage('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Sweety 💗</h1>
        <p>Blood Glucose Tracker</p>

        <h2>Create Account</h2>
        <p className="login-description">
          Register to start tracking your glucose.
        </p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            maxLength={100}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            maxLength={255}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            maxLength={72}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {message && <p className="register-link">{message}</p>}

        <p className="register-link">
          Already have an account?{' '}
          <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
