
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { apiFetch } from '../lib/api'

function AddReading() {
  const [glucoseLevel, setGlucoseLevel] = useState('')
  const [readingDate, setReadingDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const { token } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await apiFetch('/api/readings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            reading_date: readingDate,
            time_slot: timeSlot,
            value: Number(glucoseLevel)
          })
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Glucose reading saved successfully! 💗')
        setGlucoseLevel('')
        setReadingDate('')
        setTimeSlot('')
      } else {
        setMessage(data.message || 'Unable to save reading.')
      }

    } catch {
      setMessage('Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Sweety 💗</h1>
        <p>Blood Glucose Tracker</p>

        <h2>Add Glucose Reading</h2>

        <p className="login-description">
          Record your blood glucose level.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Glucose Level (mg/dL)</label>

          <input
            type="number"
            placeholder="Enter glucose level"
            value={glucoseLevel}
            onChange={(event) => setGlucoseLevel(event.target.value)}
            min="40"
            max="600"
            step="1"
            required
          />

          <label>Reading Date</label>

          <input
            type="date"
            value={readingDate}
            onChange={(event) => setReadingDate(event.target.value)}
            required
          />

          <label>Time Slot</label>

          <select
            value={timeSlot}
            onChange={(event) => setTimeSlot(event.target.value)}
            required
          >
            <option value="">Select time slot</option>
            <option value="Morning (fasting)">Morning (fasting)</option>
            <option value="After breakfast">After breakfast</option>
            <option value="After lunch">After lunch</option>
            <option value="After dinner">After dinner</option>
          </select>

          <div className="form-actions">
            <button type="submit" disabled={loading}>
              {loading ? 'Saving Reading...' : 'Save Reading'}
            </button>

            <button
              type="button"
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        </form>

        {message && (
          <p className="register-link">{message}</p>
        )}
      </div>
    </div>
  )
}

export default AddReading
