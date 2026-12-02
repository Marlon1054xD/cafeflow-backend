import { Navigate, Route, Routes } from 'react-router-dom'
import { SessionProvider } from './auth/SessionContext.jsx'
import ProtectedRoute from './components/ProtectedRoute'
import CatalogPage from './pages/CatalogPage'
import LoginPage from './pages/LoginPage'
import PedidoDetailPage from './pages/PedidoDetailPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import AdminPage from './pages/AdminPage'
import { useSession } from './auth/useSession'

function AppRoutes() {
  const { session } = useSession()

  return (
    <Routes>
      <Route
        path="/login"
        element={session ? <Navigate to="/catalogo" replace /> : <LoginPage />}
      />
      <Route
        path="/registro"
        element={session ? <Navigate to="/catalogo" replace /> : <RegisterPage />}
      />
      <Route element={<ProtectedRoute />}>
        <Route path="/catalogo" element={<CatalogPage />} />
        <Route path="/pedidos/:id" element={<PedidoDetailPage />} />
        <Route path="/perfil" element={<ProfilePage />} />
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Route>
      <Route
        path="*"
        element={<Navigate to={session ? '/catalogo' : '/login'} replace />}
      />
    </Routes>
  )
}

export default function App() {
  return (
    <SessionProvider>
      <AppRoutes />
    </SessionProvider>
  )
}
