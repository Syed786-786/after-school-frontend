import { apiUrl } from './apiUrl.js'

export async function fetchTeachers() {
  const response = await fetch(`${apiUrl}/teachers`)
  if (!response.ok) throw new Error('Could not load teachers.')

  return response.json()
}
