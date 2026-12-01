import { apiUrl } from './apiUrl.js'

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
