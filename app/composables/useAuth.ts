import type { ApiResponse, AuthData, User } from '~/types/api'

export function useAuth() {
  const api = useApi()
  const token = useAuthToken()
  const user = useState<User | null>('auth:user', () => null)
  const isLoggedIn = computed(() => !!token.value)

  function setSession(data: AuthData) {
    token.value = data.token
    user.value = data.user
  }

  async function register(payload: { name: string, email: string, password: string }) {
    const res = await api<ApiResponse<AuthData>>('/auth/register', { method: 'POST', body: payload })
    setSession(res.data)
  }

  async function login(payload: { email: string, password: string }) {
    const res = await api<ApiResponse<AuthData>>('/auth/login', { method: 'POST', body: payload })
    setSession(res.data)
  }

  async function fetchUser() {
    const res = await api<ApiResponse<User>>('/me')
    user.value = res.data
  }

  async function logout() {
    try {
      await api('/auth/logout', { method: 'POST' })
    }
    catch {
      // El token ya no era válido: igual limpiamos la sesión local.
    }
    finally {
      token.value = null
      user.value = null
    }
    await navigateTo('/login')
  }

  return { user, isLoggedIn, register, login, fetchUser, logout }
}
