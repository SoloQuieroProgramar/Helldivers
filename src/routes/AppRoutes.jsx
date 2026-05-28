import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import UserRoutes from './UserRoutes'
import AdminRoutes from './AdminRoutes'
import Login from '../pages/Login/Login'
import Loader from '../components/shared/Loader/Loader'

export default function AppRoutes() {
  const { loading } = useAuth()

  if (loading) return <Loader />

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/*" element={<UserRoutes />} />
      </Routes>
    </BrowserRouter>
  )
}
