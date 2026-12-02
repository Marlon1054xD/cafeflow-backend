import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSession } from '../auth/useSession'

export default function ProtectedRoute({ adminOnly = false }) {
  const { session } = useSession()
  const location = useLocation()

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (adminOnly && session.user?.rol !== 'admin') {
    return <Navigate to="/catalogo" replace />
  }

  return (
    <Outlet />
  )
}
