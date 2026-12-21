
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { apiFetch } from '../lib/api'
import { formatReadingDate } from '../lib/dates'

function MonthlyReport() {
  const { token } = useAuth()
  const navigate = useNavigate()

  const [selectedMonth, setSelectedMonth] = useState('')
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
          `/api/reports/monthly?month=${encodeURIComponent(selectedMonth)}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        ),

        apiFetch(`/api/readings?month=${encodeURIComponent(selectedMonth)}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      ])

      const reportData = await reportResponse.json()
      const readingsData = await readingsResponse.json()

      if (!reportResponse.ok) {
        setMessage(reportData.message || 'Unable to load monthly report.')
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

        <h2>Monthly Glucose Report</h2>

        <p className="login-description">
          View your glucose readings for a selected month.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Select Month</label>

          <input
            type="month"
            value={selectedMonth}
            onChange={(event) => setSelectedMonth(event.target.value)}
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
                <p>No readings recorded in this month.</p>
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
                      <p>
                        {formatReadingDate(reading.reading_date)}
                      </p>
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

export default MonthlyReport
