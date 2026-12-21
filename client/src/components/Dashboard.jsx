
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { apiFetch } from '../lib/api'
import { formatReadingDate, toLocalDateInputValue } from '../lib/dates'

function Dashboard() {
  const { token, logout } = useAuth()
  const navigate = useNavigate()

  const [readings, setReadings] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [editingReading, setEditingReading] = useState(null)

  const [readingDate, setReadingDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [value, setValue] = useState('')

  useEffect(() => {
    const fetchReadings = async () => {
      try {
        const response = await apiFetch('/api/readings', {
            headers: {
              Authorization: `Bearer ${token}`
            }
        })

        const data = await response.json()

        if (response.ok) {
          setReadings(data.readings || [])
        } else {
          setMessage(data.message || 'Unable to load readings.')
        }
      } catch {
        setMessage('Unable to connect to the server.')
      } finally {
        setLoading(false)
      }
    }

    fetchReadings()
  }, [token])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleEdit = (reading) => {
    setEditingReading(reading)
    setReadingDate(String(reading.reading_date).slice(0, 10))
    setTimeSlot(reading.time_slot)
    setValue(String(reading.value))
    setMessage('')
  }

  const handleUpdate = async (event) => {
    event.preventDefault()

    try {
      const response = await apiFetch(`/api/readings/${editingReading.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            reading_date: readingDate,
            time_slot: timeSlot,
            value: Number(value)
          })
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Unable to update reading.')
        return
      }

      setReadings((previousReadings) =>
        previousReadings.map((reading) =>
          reading.id === editingReading.id
            ? {
                ...reading,
                reading_date: readingDate,
                time_slot: timeSlot,
                value: Number(value)
              }
            : reading
        )
      )

      setEditingReading(null)
      setMessage('Reading updated successfully! 💗')
    } catch {
      setMessage('Unable to connect to the server.')
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this glucose reading?'
    )

    if (!confirmed) {
      return
    }

    try {
      const response = await apiFetch(`/api/readings/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Unable to delete reading.')
        return
      }

      setReadings((previousReadings) =>
        previousReadings.filter((reading) => reading.id !== id)
      )

      setMessage('Reading deleted successfully! 💗')

      if (editingReading?.id === id) {
        setEditingReading(null)
      }
    } catch {
      setMessage('Unable to connect to the server.')
    }
  }

  const today = toLocalDateInputValue()

  const todayReadings = readings.filter(
    (reading) =>
      String(reading.reading_date).slice(0, 10) === today
  )

  const latestReading = readings.length > 0 ? readings[0] : null

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Sweety 💗</h1>
          <p>Blood Glucose Tracker</p>
        </div>
      </header>

      <section className="dashboard-welcome">
        <h2>Hello, Welcome! 👋</h2>
        <p>Take care of your health, one reading at a time.</p>
      </section>

      <section className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Latest Reading</h3>

          <h2>
            {loading
              ? 'Loading...'
              : latestReading
                ? `${latestReading.value} mg/dL`
                : '-- mg/dL'}
          </h2>

          <p>
            {latestReading
              ? latestReading.time_slot
              : 'No readings yet'}
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Today's Readings</h3>
          <h2>{loading ? '...' : todayReadings.length}</h2>
          <p>Readings recorded today</p>
        </div>
      </section>

      {message && <p className="register-link">{message}</p>}

      <section className="dashboard-actions">
        <h2>Quick Actions</h2>

        <div className="quick-actions">
          <button
            type="button"
            onClick={() => navigate('/add-reading')}
          >
            + Add Glucose Reading
          </button>

          <button
            type="button"
            onClick={() => navigate('/daily-report')}
          >
            View Daily Report
          </button>

          <button
            type="button"
            onClick={() => navigate('/monthly-report')}
          >
            View Monthly Report
          </button>

          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>

      {editingReading && (
        <section className="dashboard-actions">
          <h2>Edit Glucose Reading</h2>

          <form onSubmit={handleUpdate}>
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
              <option value="Morning (fasting)">Morning (fasting)</option>
              <option value="After breakfast">After breakfast</option>
              <option value="After lunch">After lunch</option>
              <option value="After dinner">After dinner</option>
            </select>

            <label>Glucose Value (mg/dL)</label>
            <input
              type="number"
              min="40"
              max="600"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              required
            />

            <div className="form-actions">
              <button type="submit">
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditingReading(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="dashboard-actions">
        <h2>Recent Glucose Readings</h2>

        {loading ? (
          <p>Loading readings...</p>
        ) : readings.length === 0 ? (
          <p>No glucose readings recorded yet.</p>
        ) : (
          <div className="reading-list">
            {readings.slice(0, 5).map((reading) => (
              <div className="dashboard-card" key={reading.id}>
                <h3>{reading.value} mg/dL</h3>
                <p>{reading.time_slot}</p>
                <p>
                  {formatReadingDate(reading.reading_date)}
                </p>

                <div className="reading-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(reading)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(reading.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Dashboard

