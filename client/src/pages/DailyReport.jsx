
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { apiFetch } from '../lib/api'
import { formatReadingDate } from '../lib/dates'

function DailyReport() {
  const { token } = useAuth()
  const navigate = useNavigate()

  const [selectedDate, setSelectedDate] = useState('')
  const [report, setReport] = useState(null)
  const [readings, setReadings] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setMessage('')
    setReport(null)
    setReadings([])

    try {
      const [reportResponse, readingsResponse] = await Promise.all([
        apiFetch(
          `/api/reports/daily?date=${encodeURIComponent(selectedDate)}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        ),

        apiFetch(`/api/readings?date=${encodeURIComponent(selectedDate)}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      ])

      const reportData = await reportResponse.json()
      const readingsData = await readingsResponse.json()

      if (!reportResponse.ok) {
        setMessage(reportData.message || 'Unable to load daily report.')
        return
      }

      setReport(reportData.report)

      if (!readingsResponse.ok) {
        setMessage(readingsData.message || 'Unable to load individual readings.')
        return
      }

      setReadings(readingsData.readings || [])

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

        <h2>Daily Glucose Report</h2>

        <p className="login-description">
          View your glucose readings for a selected date.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Select Date</label>

          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Loading Report...' : 'Generate Report'}
          </button>
        </form>

        {message && (
          <p className="register-link">{message}</p>
        )}

        <div className="report-layout">
          {report && (
            <section className="dashboard-actions report-summary">
              <h2>Report Summary</h2>

              <p>Total Readings: {report.total_readings}</p>

              {Number(report.total_readings) > 0 ? (
                <>
                  <p>
                    Highest Reading: {report.maximum_value} mg/dL
                  </p>

                  <p>
                    Lowest Reading: {report.minimum_value} mg/dL
                  </p>

                  <p>
                    Average Reading: {Number(report.average_value).toFixed(2)} mg/dL
                  </p>
                </>
              ) : (
                <p>No readings recorded on this date.</p>
              )}

              <h2>Glucose Readings</h2>

              {readings.length === 0 ? (
                <p>No individual readings available.</p>
              ) : (
                <div className="reading-list">
                  {readings.map((reading) => (
                    <div className="dashboard-card" key={reading.id}>
                      <h3>{reading.value} mg/dL</h3>
                      <p>{reading.time_slot}</p>
                      <p>{formatReadingDate(reading.reading_date)}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          <div className="page-actions">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailyReport
