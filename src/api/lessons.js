const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')

export async function fetchLessons() {
  const response = await fetch(`${apiUrl}/lessons`)
  if (!response.ok) {
    throw new Error('Could not load lessons.')
  }

  return response.json()
}

export function lessonImageUrl(filename) {
  return `${apiUrl}/images/${encodeURIComponent(filename)}`
}
