export interface ParsedApiError {
  status: number | null
  message: string
  /** Errores por campo (422 de Laravel): { email: 'mensaje' } */
  fields: Record<string, string>
}

interface FetchErrorLike {
  statusCode?: number
  status?: number
  data?: { message?: string, errors?: Record<string, string[]> }
}

export function parseApiError(e: unknown): ParsedApiError {
  const err = (e ?? {}) as FetchErrorLike
  const status = err.statusCode ?? err.status ?? null

  const fields: Record<string, string> = {}
  for (const [key, messages] of Object.entries(err.data?.errors ?? {})) {
    fields[key] = messages[0] ?? ''
  }

  let message = err.data?.message
  if (status === 429) {
    message = 'Demasiados intentos. Esperá un momento y volvé a probar.'
  }
  else if (!message) {
    message = status === null
      ? 'No pudimos conectar con el servidor. Revisá tu conexión.'
      : 'Ocurrió un error inesperado. Intentá de nuevo.'
  }

  return { status, message, fields }
}
