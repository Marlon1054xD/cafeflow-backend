import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  createBeer,
  deleteBeer,
  getAdminUsers,
  getCervezas,
  updateAdminUser,
} from '../api/client'
import { useSession } from '../auth/useSession'

export default function AdminPage() {
  const { session } = useSession()
  const [users, setUsers] = useState([])
  const [beers, setBeers] = useState([])
  const [error, setError] = useState('')
  const [beerForm, setBeerForm] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    disponible: true,
  })

  const load = useCallback(async () => {
    try {
      const [loadedUsers, loadedBeers] = await Promise.all([
        getAdminUsers(session.token),
        getCervezas(),
      ])
      setUsers(loadedUsers)
      setBeers(loadedBeers)
    } catch (loadError) {
      setError(loadError.message)
    }
  }, [session.token])

  useEffect(() => { load() }, [load])

  async function handleCreateBeer(event) {
    event.preventDefault()
    setError('')
    try {
      await createBeer({
        ...beerForm,
        precio: Number(beerForm.precio),
      }, session.token)
      setBeerForm({ nombre: '', descripcion: '', precio: '', disponible: true })
      await load()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleDeleteBeer(id) {
    if (!window.confirm('¿Eliminar esta cerveza? Los pedidos históricos se conservarán.')) return
    try {
      await deleteBeer(id, session.token)
      await load()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleUpdateUser(user, name, role) {
    try {
      const result = await updateAdminUser(user.id, { nombre: name, rol: role }, session.token)
      setUsers((current) => current.map((item) => item.id === user.id ? result.user : item))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="admin-page" data-testid="admin-panel">
      <header className="catalog-header">
        <Link className="brand" to="/catalogo">CaféFlow Admin</Link>
        <Link className="button button-quiet" id="admin-volver" to="/catalogo">Catálogo</Link>
      </header>
      <section className="admin-content">
        <h1>Panel administrativo</h1>
        {error && <p className="form-error" data-testid="admin-error" role="alert">{error}</p>}
        <h2>Inventario</h2>
        <form className="admin-form" id="admin-crear-cerveza" onSubmit={handleCreateBeer}>
          <div className="form-field"><label htmlFor="beer-nombre">Nombre</label><input id="beer-nombre" value={beerForm.nombre} onChange={(event) => setBeerForm({ ...beerForm, nombre: event.target.value })} required /></div>
          <div className="form-field"><label htmlFor="beer-descripcion">Descripción</label><input id="beer-descripcion" value={beerForm.descripcion} onChange={(event) => setBeerForm({ ...beerForm, descripcion: event.target.value })} required /></div>
          <div className="form-field"><label htmlFor="beer-precio">Precio COP</label><input id="beer-precio" type="number" min="1" value={beerForm.precio} onChange={(event) => setBeerForm({ ...beerForm, precio: event.target.value })} required /></div>
          <label><input id="beer-disponible" type="checkbox" checked={beerForm.disponible} onChange={(event) => setBeerForm({ ...beerForm, disponible: event.target.checked })} /> Disponible</label>
          <button className="button button-primary" id="beer-submit" type="submit">Crear cerveza</button>
        </form>
        <div className="admin-table" data-testid="admin-inventario">
          {beers.map((beer) => (
            <article className="admin-row" key={beer.id}>
              <span>{beer.nombre}</span>
              <span>{beer.precio} COP</span>
              <button className="button button-danger" id={`beer-eliminar-${beer.id}`} onClick={() => handleDeleteBeer(beer.id)} type="button">Eliminar</button>
            </article>
          ))}
        </div>
        <h2>Usuarios</h2>
        <div className="admin-table" data-testid="admin-usuarios">
          {users.map((user) => (
            <article className="admin-row" key={user.id} data-user-id={user.id}>
              <input
                id={`user-nombre-${user.id}`}
                aria-label={`Nombre de ${user.email}`}
                defaultValue={user.nombre}
                onBlur={(event) => handleUpdateUser(user, event.target.value, user.rol)}
              />
              <span>{user.email}</span>
              <select
                id={`user-rol-${user.id}`}
                aria-label={`Rol de ${user.email}`}
                defaultValue={user.rol}
                onChange={(event) => handleUpdateUser(user, user.nombre, event.target.value)}
              >
                <option value="cliente">cliente</option>
                <option value="admin">admin</option>
              </select>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
