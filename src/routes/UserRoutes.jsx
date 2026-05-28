import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Layout from '../components/shared/Layout/Layout'
import NotFound from '../pages/NotFound/NotFound'
import Arsenal from '../pages/Arsenal/Arsenal'
import Map from '../pages/Map/Map'
import Resources from '../pages/Resources/Resources'

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" replace />
}

export default function UserRoutes() {
  return (
    <Routes>
      <Route path="/arsenal" element={<PrivateRoute><Arsenal /></PrivateRoute>} />
      <Route path="/map" element={<PrivateRoute><Map /></PrivateRoute>} />
      <Route path="/resources" element={<PrivateRoute><Resources /></PrivateRoute>} />
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/arsenal" replace />} />
    </Routes>
  )
}