import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { uploadAvatar } from '../api/client'
import { useSession } from '../auth/useSession'

export default function ProfilePage() {
  const { session, logout, updateUser } = useSession()
  const navigate = useNavigate()
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!file) {
      setError('Selecciona una imagen JPG o PNG.')
      return
    }
    setError('')
    setSuccess('')
    setIsSubmitting(true)
    try {
      const result = await uploadAvatar(file, session.token)
      updateUser(result.user)
      setSuccess('Foto de perfil actualizada.')
    } catch (requestError) {
      setError(requestError.message || 'No se pudo actualizar la foto.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="admin-page" data-testid="perfil-page">
      <header className="catalog-header">
        <Link className="brand" to="/catalogo">CaféFlow</Link>
        <div className="header-account">
          <Link className="button button-quiet" to="/catalogo" id="perfil-volver">Catálogo</Link>
          <button className="button button-quiet" id="perfil-cerrar-sesion" onClick={handleLogout} type="button">Cerrar sesión</button>
        </div>
      </header>
      <section className="admin-content">
        <h1>Mi perfil</h1>
        <div className="profile-card">
          {session.user?.avatarUrl ? (
            <img className="profile-avatar" src={session.user.avatarUrl} alt="Foto de perfil" data-testid="profile-avatar" />
          ) : (
            <div className="profile-avatar-placeholder" data-testid="profile-avatar">Sin foto</div>
          )}
          <p><strong>{session.user?.nombre}</strong></p>
          <p>{session.user?.email}</p>
          <p>Rol: {session.user?.rol}</p>
        </div>
        <form className="admin-form" onSubmit={handleSubmit} id="avatar-form">
          <div className="form-field">
            <label htmlFor="avatar-file">Foto JPG o PNG (máximo 2 MB)</label>
            <input
              id="avatar-file"
              accept=".jpg,.jpeg,.png,image/jpeg,image/png"
              type="file"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </div>
          {error && <p className="form-error" data-testid="avatar-error" role="alert">{error}</p>}
          {success && <p className="form-success" data-testid="avatar-success" role="status">{success}</p>}
          <button className="button button-primary" id="avatar-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Subiendo…' : 'Actualizar foto'}
          </button>
        </form>
      </section>
    </main>
  )
}
