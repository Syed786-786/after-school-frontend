import { apiUrl } from './apiUrl.js'

export function saveOrder(order) {
  return sendRequest('/orders', 'POST', order)
}

export function updateAvailability(orderId) {
  return sendRequest('/lessons', 'PUT', { orderId })
}

async function sendRequest(path, method, body) {
  const response = await fetch(`${apiUrl}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    const error = new Error(data.error || 'Checkout could not be completed. Try again.')
    error.status = response.status
    throw error
  }

  return response.json()
}
