import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ToastProvider } from './contexts/ToastContext'
import { DashboardProvider } from './contexts/DashboardContext'
import Toast from './components/common/Toast'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'

function ProtectedRoute({ children }) {
  // In production, check auth from AuthContext
  return children
}

export default function App() {
  const isAuthenticated = true // Mock for now

  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <DashboardProvider>
            <Suspense
              fallback={
                <div className="flex items-center justify-center h-screen bg-[#0d1117]">
                  <div className="text-slate-400">Loading...</div>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route
                  path="/dashboard/*"
                  element={
                    isAuthenticated ? (
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    ) : (
                      <Navigate to="/" replace />
                    )
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
            <Toast />
          </DashboardProvider>
        </ToastProvider>
      </AuthProvider>
    </Router>
  )
}
