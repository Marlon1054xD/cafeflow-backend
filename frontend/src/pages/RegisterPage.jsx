import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ApiError, register } from '../api/client'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await register(nombre, email, password)
      navigate('/login', {
        replace: true,
        state: { message: 'Registro creado. Ya puedes iniciar sesión.' },
      })
    } catch (requestError) {
      setError(requestError instanceof ApiError
        ? requestError.message
        : 'No se pudo crear la cuenta.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-layout">
      <section className="login-panel" aria-labelledby="register-title">
        <Link className="brand" to="/login">CaféFlow</Link>
        <p className="eyebrow">Crea tu cuenta</p>
        <h1 id="register-title">Bienvenido.</h1>
        <form className="login-form" onSubmit={handleSubmit} id="register-form">
          <div className="form-field">
            <label htmlFor="register-nombre">Nombre</label>
            <input id="register-nombre" value={nombre} onChange={(event) => setNombre(event.target.value)} required />
          </div>
          <div className="form-field">
            <label htmlFor="register-email">Correo electrónico</label>
            <input id="register-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>
          <div className="form-field">
            <label htmlFor="register-password">Contraseña</label>
            <input id="register-password" type="password" minLength="8" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </div>
          {error && <p className="form-error" data-testid="register-error" role="alert">{error}</p>}
          <button className="button button-primary login-submit" id="register-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>
        <p className="login-register">¿Ya tienes cuenta? <Link to="/login" id="login-link">Iniciar sesión</Link></p>
      </section>
      <aside className="login-aside" aria-label="CaféFlow" />
    </main>
  )
}
