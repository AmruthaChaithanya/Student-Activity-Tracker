import axios from 'axios'

const STORAGE_KEYS = {
  USERS: 'sat_users',
  ACTIVITIES: 'sat_activities',
  STUDENTS: 'sat_students'
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
const apiClient = axios.create({ baseURL: API_BASE })

function ensureInitial() {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify([]))
  }
}

ensureInitial()

export const auth = {
  login: async ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]')
    const user = users.find(u => u.email === email && u.password === password)
    if (!user) throw new Error('Invalid credentials')
    const token = btoa(email + ':' + Date.now())
    localStorage.setItem('sat_token', token)
    localStorage.setItem('sat_current_user', JSON.stringify({ email: user.email, name: user.name }))
    return { token }
  },
  register: async ({ name, email, password }) => {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]')
    if (users.find(u => u.email === email)) throw new Error('Email already exists')
    users.push({ name, email, password })
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
    return { ok: true }
  },
  logout: async () => {
    localStorage.removeItem('sat_token')
    localStorage.removeItem('sat_current_user')
    return { ok: true }
  },
  currentUser: () => JSON.parse(localStorage.getItem('sat_current_user') || 'null')
}

export const activitiesApi = {
  list: async (filters = {}) => {
    const params = {}
    if (filters.q) params.q = filters.q
    const response = await apiClient.get('/activities', { params })
    return response.data
  },
  add: async (payload) => {
    const response = await apiClient.post('/activities', payload)
    return response.data
  }
}

export const studentsApi = {
  list: async (filters = {}) => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]')
    let filtered = items
    
    if (filters.q) {
      const q = filters.q.toLowerCase()
      filtered = filtered.filter(s => 
        s.student_name?.toLowerCase().includes(q) || 
        s.email?.toLowerCase().includes(q)
      )
    }
    
    if (filters.course && filters.course !== 'all') {
      filtered = filtered.filter(s => s.course === filters.course)
    }
    
    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(s => s.status === filters.status)
    }
    
    await new Promise(r => setTimeout(r, 200))
    return filtered
  },
  add: async (payload) => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]')
    if (items.find(s => s.email === payload.email)) throw new Error('Email already exists')
    const id = 'std_' + Date.now()
    const item = { id, ...payload, created_at: new Date().toISOString() }
    items.push(item)
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(items))
    await new Promise(r => setTimeout(r, 300))
    return item
  },
  update: async (id, payload) => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]')
    const idx = items.findIndex(s => s.id === id)
    if (idx === -1) throw new Error('Student not found')
    items[idx] = { ...items[idx], ...payload }
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(items))
    await new Promise(r => setTimeout(r, 300))
    return items[idx]
  },
  delete: async (id) => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]')
    const filtered = items.filter(s => s.id !== id)
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(filtered))
    await new Promise(r => setTimeout(r, 200))
    return { ok: true }
  },
  getById: async (id) => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]')
    return items.find(s => s.id === id)
  },
  getCourses: async () => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]')
    const courses = [...new Set(items.map(s => s.course).filter(Boolean))]
    return courses.sort()
  }
}

export const summaryApi = {
  get: async () => {
    const response = await apiClient.get('/summary')
    return response.data
  }
}
