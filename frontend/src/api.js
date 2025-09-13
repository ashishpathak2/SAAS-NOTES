const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function getToken() {
  return localStorage.getItem('token')
}

async function request(path, options = {}) {
  const headers = options.headers || {}
  headers['Content-Type'] = 'application/json'
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`
  const res = await fetch(API_URL + path, { ...options, headers })
  const text = await res.text()
  let data = null
  try { data = text ? JSON.parse(text) : null } catch (e) { data = text }
  if (!res.ok) throw { status: res.status, body: data }
  return data
}

export async function login(email, password) {
  return request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
}

export async function fetchNotes() {
  return request('/api/notes')
}

export async function createNote(payload) {
  return request('/api/notes', { method: 'POST', body: JSON.stringify(payload) })
}

export async function updateNote(id, payload) {
  return request(`/api/notes/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
}

export async function deleteNote(id) {
  return request(`/api/notes/${id}`, { method: 'DELETE' })
}

export async function upgradeTenant(slug) {
  return request(`/api/tenants/${slug}/upgrade`, { method: 'POST' })
}
