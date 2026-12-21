
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Dashboard from './components/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Register from './pages/Register'
import AddReading from './pages/AddReading'
import DailyReport from './pages/DailyReport'
import MonthlyReport from './pages/MonthlyReport'

import { AuthProvider } from './context/AuthProvider'

import './App.css'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename="/sweety-blood-glucose-tracker">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-reading"
            element={
              <ProtectedRoute>
                <AddReading />
              </ProtectedRoute>
            }
          />

          <Route
            path="/daily-report"
            element={
              <ProtectedRoute>
                <DailyReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/monthly-report"
            element={
              <ProtectedRoute>
                <MonthlyReport />
              </ProtectedRoute>
            }
          />
        </Routes>
     <BrowserRouter basename="/sweety-blood-glucose-tracker">
    </AuthProvider>
  )
}

export default App
