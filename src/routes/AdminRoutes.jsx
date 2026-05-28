import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AdminRoute({ children }) {
  const { user } = useAuth()
  return user?.email === import.meta.env.VITE_ADMIN_EMAIL
    ? children
    : <Navigate to="/arsenal" replace />
}

export default function AdminRoutes() {
  return (
    <Routes>
      <Route
        path="*"
        element={
          <AdminRoute>
            <div>Admin Panel — próximamente</div>
          </AdminRoute>
        }
      />
    </Routes>
  )
}
