export const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}${path}`)
  } catch {
    throw new ApiError(
      "We couldn't reach the directory. Check your connection and try again.",
    )
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError("We couldn't find what you were looking for.", 404)
    }

    throw new ApiError(
      `The server returned an error (${response.status}). Please try again.`,
      response.status,
    )
  }

  try {
    return await response.json()
  } catch {
    throw new ApiError(
      'The server sent back something unexpected. Please try again.',
      response.status,
    )
  }
}

export function getUsers() {
  return request('/users')
}

export function getUserById(id) {
  return request(`/users/${encodeURIComponent(id)}`)
}
