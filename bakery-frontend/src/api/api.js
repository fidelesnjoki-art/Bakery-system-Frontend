import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8001/api/',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access')
  if (token) { config.headers.Authorization = `Bearer ${token}` }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const refresh = localStorage.getItem('refresh')
        const res = await axios.post('http://localhost:8001/api/token/refresh/', { refresh })
        localStorage.setItem('access', res.data.access)
        original.headers.Authorization = `Bearer ${res.data.access}`
        return api(original)
      } catch {
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api