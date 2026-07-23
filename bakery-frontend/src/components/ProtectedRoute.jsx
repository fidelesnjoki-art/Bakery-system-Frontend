import { Navigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'

export default function ProtectedRoute({ children, adminOnly = false }) {
  const token = localStorage.getItem('access')

  if (!token) return <Navigate to="/login" replace />

  if (adminOnly) {
    try {
      const decoded = jwtDecode(token)
      if (!decoded.is_staff) return <Navigate to="/dashboard" replace />
    } catch {
      return <Navigate to="/login" replace />
    }
  }

  return children
}
