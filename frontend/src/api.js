const BASE = '/api'

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let message = `Erreur ${res.status}`
    try {
      const data = await res.json()
      if (data.error) message = data.error
    } catch {
      // réponse sans corps : on garde le message par défaut
    }
    throw new Error(message)
  }

  if (res.status === 204) return null
  return res.json()
}

// Données F1 (la saison est choisie par l'utilisateur)
export const getRaces = (season) => request(`/f1/${season}/races`)
export const getResults = (season, round) => request(`/f1/${season}/races/${round}/results`)
export const getStandings = (season) => request(`/f1/${season}/standings/drivers`)

// Authentification
export const register = (username, email, password) =>
  request('/auth/register', { method: 'POST', body: { username, email, password } })

export const login = (username, password) =>
  request('/auth/login', { method: 'POST', body: { username, password } })

// Réactions des fans
export const getPosts = () => request('/posts')

export const createPost = (raceRound, content, token) =>
  request('/posts', { method: 'POST', body: { raceRound, content }, token })

export const deletePost = (id, token) =>
  request(`/posts/${id}`, { method: 'DELETE', token })