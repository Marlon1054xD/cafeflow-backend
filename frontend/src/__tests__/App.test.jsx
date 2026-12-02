import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import App from '../App.jsx'
import {
  ApiError,
  createBeer,
  crearPedido,
  getAdminUsers,
  getCervezas,
  getPedido,
  login,
  updateAdminUser,
} from '../api/client'

jest.mock('../api/client', () => {
  class MockApiError extends Error {
    constructor(message, status, response) {
      super(message)
      this.name = 'ApiError'
      this.status = status
      this.response = response
    }
  }

  return {
    ApiError: MockApiError,
    createBeer: jest.fn(),
    crearPedido: jest.fn(),
    deleteBeer: jest.fn(),
    getAdminUsers: jest.fn(),
    getCervezas: jest.fn(),
    getPedido: jest.fn(),
    login: jest.fn(),
    updateAdminUser: jest.fn(),
  }
})

const TEST_TOKEN = 'jwt-prueba-cafeflow'
const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

function CurrentPath() {
  const location = useLocation()
  return <output data-testid="current-path">{location.pathname}</output>
}

function renderApp(initialPath = '/login') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <App />
      <CurrentPath />
    </MemoryRouter>,
  )
}

async function signIn(user) {
  await user.type(
    screen.getByRole('textbox', { name: 'Correo electrónico' }),
    'cliente@example.test',
  )
  await user.type(screen.getByLabelText('Contraseña'), 'clave-de-prueba')
  await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
}

const beers = [
  {
    id: 'lager-001',
    nombre: 'Lager',
    descripcion: 'Suave y refrescante',
    precio: 8500,
    disponible: true,
  },
  {
    id: 'stout-002',
    nombre: 'Stout',
    descripcion: 'Tostada e intensa',
    precio: 10500,
    disponible: false,
  },
]

beforeEach(() => {
  jest.resetAllMocks()
  login.mockResolvedValue({
    access_token: TEST_TOKEN,
    user: { nombre: 'Ana', rol: 'cliente' },
  })
  createBeer.mockResolvedValue({ id: 'beer-admin-001' })
  getCervezas.mockResolvedValue([])
  getAdminUsers.mockResolvedValue([])
  crearPedido.mockResolvedValue({ id: 'pedido-123' })
  getPedido.mockResolvedValue({
    id: 'pedido-123',
    items: [
      {
        cervezaId: 'lager-001',
        nombre: 'Lager',
        cantidad: 2,
        precioUnitario: 8500,
      },
    ],
    total: 17000,
    estado: 'pendiente',
  })
  updateAdminUser.mockResolvedValue({
    user: {
      id: 'cliente-001',
      nombre: 'Cliente de prueba',
      email: 'cliente@example.test',
      rol: 'admin',
    },
  })
})

afterEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

test('mantiene el formulario en /login y muestra el error ante HTTP 401', async () => {
  const user = userEvent.setup()
  login.mockRejectedValueOnce(new ApiError('Unauthorized', 401, { message: 'Unauthorized' }))
  renderApp()

  await signIn(user)

  expect(await screen.findByTestId('login-error')).toHaveTextContent(
    'Correo o contraseña incorrectos.',
  )
  expect(screen.getByTestId('current-path')).toHaveTextContent('/login')
  expect(login).toHaveBeenCalledWith('cliente@example.test', 'clave-de-prueba')
})

test('guarda la sesión real y navega a /catalogo después del login exitoso', async () => {
  const user = userEvent.setup()
  renderApp()

  await signIn(user)

  expect(await screen.findByTestId('catalogo')).toBeInTheDocument()
  expect(screen.getByText('Hola, Ana')).toBeInTheDocument()
  expect(screen.getByTestId('current-path')).toHaveTextContent('/catalogo')
  expect(login).toHaveBeenCalledWith('cliente@example.test', 'clave-de-prueba')
})

test('muestra el estado vacío cuando el catálogo no tiene cervezas', async () => {
  const user = userEvent.setup()
  getCervezas.mockResolvedValueOnce([])
  renderApp()

  await signIn(user)

  expect(
    await screen.findByText(/Todavía no hay cervezas en el catálogo/),
  ).toBeInTheDocument()
  expect(getCervezas).toHaveBeenCalledTimes(1)
})

test('muestra precios en COP y no permite seleccionar una cerveza agotada', async () => {
  const user = userEvent.setup()
  getCervezas.mockResolvedValueOnce(beers)
  renderApp()

  await signIn(user)

  const lagerHeading = await screen.findByRole('heading', { name: 'Lager' })
  const lagerCard = lagerHeading.closest('[data-testid="cerveza-card"]')
  expect(within(lagerCard).getByRole('heading', { name: 'Lager' })).toBeInTheDocument()
  expect(
    within(lagerCard).getByText(
      (_content, element) =>
        element.classList.contains('beer-price') &&
        element.textContent === copFormatter.format(8500),
    ),
  ).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Stout' })).toBeInTheDocument()
  expect(
    screen.getByText(
      (_content, element) =>
        element.classList.contains('beer-price') &&
        element.textContent === copFormatter.format(10500),
    ),
  ).toBeInTheDocument()

  const soldOutButton = screen.getByRole('button', { name: 'No disponible' })
  expect(soldOutButton).toBeDisabled()
  await user.click(soldOutButton)
  expect(screen.queryByRole('heading', { name: 'Pedir Stout' })).not.toBeInTheDocument()
  expect(crearPedido).not.toHaveBeenCalled()
})

test('crea el pedido con cerveza, cantidad y JWT y muestra su detalle confirmado', async () => {
  const user = userEvent.setup()
  getCervezas.mockResolvedValueOnce([beers[0]])
  crearPedido.mockResolvedValueOnce({ id: 'pedido-456' })
  getPedido.mockResolvedValueOnce({
    id: 'pedido-456',
    items: [
      {
        cervezaId: 'lager-001',
        nombre: 'Lager',
        cantidad: 2,
        precioUnitario: 8500,
      },
    ],
    total: 17000,
    estado: 'pendiente',
  })
  renderApp()

  await signIn(user)
  await user.click(await screen.findByRole('button', { name: 'Pedir esta cerveza' }))
  const quantity = screen.getByRole('spinbutton', { name: 'Cantidad' })
  await user.clear(quantity)
  await user.type(quantity, '2')
  await user.click(screen.getByRole('button', { name: 'Confirmar pedido' }))

  expect((await screen.findByTestId('pedido-total')).textContent).toBe(
    `Total: ${copFormatter.format(17000)}`,
  )
  expect(screen.getByTestId('pedido-estado')).toHaveTextContent('pendiente')
  expect(screen.getByTestId('current-path')).toHaveTextContent('/pedidos/pedido-456')
  expect(crearPedido).toHaveBeenCalledWith('lager-001', 2, TEST_TOKEN)
  expect(getPedido).toHaveBeenCalledWith('pedido-456', TEST_TOKEN)
})

test('rechaza la cantidad cero y no solicita crear un pedido', async () => {
  const user = userEvent.setup()
  getCervezas.mockResolvedValueOnce([beers[0]])
  renderApp()

  await signIn(user)
  await user.click(await screen.findByRole('button', { name: 'Pedir esta cerveza' }))
  const quantity = screen.getByRole('spinbutton', { name: 'Cantidad' })
  await user.clear(quantity)
  await user.type(quantity, '0')

  expect(quantity).toHaveValue(0)
  expect(quantity.validity.rangeUnderflow).toBe(true)
  await user.click(screen.getByRole('button', { name: 'Confirmar pedido' }))
  expect(crearPedido).not.toHaveBeenCalled()
  expect(screen.getByTestId('current-path')).toHaveTextContent('/catalogo')
})

test('no crea una sesión ni navega si el login no devuelve un token', async () => {
  const user = userEvent.setup()
  login.mockResolvedValueOnce({ user: { nombre: 'Ana', rol: 'cliente' } })
  renderApp()

  await signIn(user)

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'La API no devolvió un token de acceso válido.',
  )
  expect(screen.getByTestId('current-path')).toHaveTextContent('/login')
  expect(screen.queryByTestId('catalogo')).not.toBeInTheDocument()
})

test('ProtectedRoute devuelve al login sin sesión y bloquea /admin para Cliente', async () => {
  const user = userEvent.setup()
  renderApp('/admin')

  expect(screen.getByTestId('current-path')).toHaveTextContent('/login')
  await signIn(user)

  expect(await screen.findByTestId('catalogo')).toBeInTheDocument()
  expect(screen.getByTestId('current-path')).toHaveTextContent('/catalogo')
  expect(screen.queryByTestId('admin-panel')).not.toBeInTheDocument()
})

test('Admin crea una cerveza y cambia el rol de un usuario desde Administración', async () => {
  const user = userEvent.setup()
  const adminBeers = []
  login.mockResolvedValueOnce({
    access_token: TEST_TOKEN,
    user: { id: 'admin-001', nombre: 'Marta', rol: 'admin' },
  })
  getAdminUsers.mockResolvedValue([
    {
      id: 'cliente-001',
      nombre: 'Cliente de prueba',
      email: 'cliente@example.test',
      rol: 'cliente',
    },
  ])
  getCervezas.mockImplementation(async () => adminBeers)
  createBeer.mockImplementation(async (beer) => {
    const savedBeer = { ...beer, id: 'beer-admin-001' }
    adminBeers.push(savedBeer)
    return savedBeer
  })
  renderApp()

  await signIn(user)
  await user.click(await screen.findByRole('link', { name: 'Administración' }))
  expect(await screen.findByTestId('admin-panel')).toBeInTheDocument()
  expect(await screen.findByLabelText('Rol de cliente@example.test')).toHaveValue(
    'cliente',
  )

  await user.type(screen.getByLabelText('Nombre'), 'Cerveza de prueba')
  await user.type(screen.getByLabelText('Descripción'), 'Lote de prueba QA')
  await user.type(screen.getByLabelText('Precio COP'), '9200')
  await user.click(screen.getByRole('button', { name: 'Crear cerveza' }))

  expect(await screen.findByText('Cerveza de prueba')).toBeInTheDocument()
  expect(createBeer).toHaveBeenCalledWith(
    {
      nombre: 'Cerveza de prueba',
      descripcion: 'Lote de prueba QA',
      precio: 9200,
      disponible: true,
    },
    TEST_TOKEN,
  )

  await user.selectOptions(
    screen.getByLabelText('Rol de cliente@example.test'),
    'admin',
  )
  expect(updateAdminUser).toHaveBeenCalledWith(
    'cliente-001',
    { nombre: 'Cliente de prueba', rol: 'admin' },
    TEST_TOKEN,
  )
})
