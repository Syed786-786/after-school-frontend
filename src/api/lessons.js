import { apiUrl } from './apiUrl.js'

export async function fetchLessons({ search = '', teacherId = '' } = {}) {
  const query = new URLSearchParams()
  if (search) query.set('search', search)
  if (teacherId) query.set('teacherId', teacherId)

  const parameters = query.toString()
  const path = parameters ? `/lessons?${parameters}` : '/lessons'
  const response = await fetch(`${apiUrl}${path}`)
  if (!response.ok) {
    throw new Error('Could not load lessons.')
  }

  return response.json()
}

export function lessonImageUrl(filename) {
  return `${apiUrl}/images/${encodeURIComponent(filename)}`
}
