import React from 'react'
import ReactDOM from 'react-dom/client'
import { AuthProvider } from './context/AuthContext'
import { ResourcesProvider } from './context/ResourcesContext'
import AppRoutes from './routes/AppRoutes'
import './index.scss'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <ResourcesProvider>
        <AppRoutes />
      </ResourcesProvider>
    </AuthProvider>
  </React.StrictMode>
)
