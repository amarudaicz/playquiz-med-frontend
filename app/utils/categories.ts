const LABELS: Record<string, string> = {
  medicine: 'Medicina',
  nursing: 'Enfermería',
  psychology: 'Psicología',
  chemistry: 'Química',
  pharmacology: 'Farmacología',
  biology: 'Biología',
}

export function categoryLabel(slug: string | null): string {
  return slug ? (LABELS[slug] ?? slug) : ''
}
