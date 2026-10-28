import type { User } from '~/types/api'

/** $fetch preconfigurado: baseURL, JSON, Bearer token y logout automático ante 401. */
export function useApi() {
  const nuxtApp = useNuxtApp()
  const config = useRuntimeConfig()
  const token = useAuthToken()
  const user = useState<User | null>('auth:user', () => null)

  return $fetch.create({
    baseURL: config.public.apiBase,
    onRequest({ options }) {
      const headers = new Headers(options.headers)
      headers.set('Accept', 'application/json')
      if (token.value) {
        headers.set('Authorization', `Bearer ${token.value}`)
      }
      options.headers = headers
    },
    async onResponseError({ response }) {
      // Token vencido o revocado
      if (response.status === 401 && token.value) {
        token.value = null
        user.value = null
        await nuxtApp.runWithContext(() => navigateTo('/login'))
      }
    },
  })
}
