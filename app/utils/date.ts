/** Suma/resta semanas a un 'YYYY-MM-DD' (aritmética en UTC, sin corrimientos de zona horaria). */
export function shiftWeek(weekStart: string, weeks: number): string {
  const d = new Date(`${weekStart}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + weeks * 7)
  return d.toISOString().slice(0, 10)
}

/** '2026-10-26' => '26 oct – 1 nov' */
export function formatWeek(weekStart: string): string {
  const start = new Date(`${weekStart}T00:00:00Z`)
  const end = new Date(start)
  end.setUTCDate(end.getUTCDate() + 6)
  const fmt = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short', timeZone: 'UTC' })
  return `${fmt.format(start)} – ${fmt.format(end)}`
}
