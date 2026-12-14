import { useAuth } from '../context/useAuth'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiFetch } from '../lib/api'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (event) => {
    event.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await apiFetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
      })

      const data = await response.json()

      if (response.ok) {
        if (!data.token) {
          setMessage('Login response did not contain a token.')
          return
        }

        login(data.token)

        setMessage('Login successful!')

        navigate('/dashboard')
      } else {
        setMessage(data.message || 'Login failed. Please try again.')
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

        <h2>Welcome Back!</h2>
        <p className="login-description">
          Please login to continue.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && (
          <p className="register-link">{message}</p>
        )}

        <p className="register-link">
          Don't have an account?{' '}
          <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
