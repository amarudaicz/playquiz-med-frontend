/** Token de Sanctum en cookie: disponible tanto en SSR como en el cliente. */
export function useAuthToken() {
  return useCookie<string | null>('auth_token', {
    maxAge: 60 * 60 * 24 * 30,
    sameSite: 'lax',
    default: () => null,
  })
}
