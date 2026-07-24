import axios from 'axios'

const getNormalizedApiUrl = () => {
  let apiUrl = import.meta.env.VITE_API_URL || ''
  if (apiUrl && !apiUrl.includes('/api')) {
    apiUrl = apiUrl.endsWith('/') ? `${apiUrl}api` : `${apiUrl}/api`
  }
  return apiUrl
}

const api = axios.create({
  baseURL: getNormalizedApiUrl(),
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
        if (!refresh) throw new Error('No refresh token')
        const apiUrl = getNormalizedApiUrl()
        const baseUrl = apiUrl.endsWith('/') ? apiUrl : `${apiUrl}/`
        const res = await axios.post(`${baseUrl}token/refresh/`, { refresh })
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

export const getMediaUrl = (imagePath) => {
  if (!imagePath) return ''
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath
  }
  const apiUrl = getNormalizedApiUrl()
  const baseUrl = apiUrl.replace(/\/api\/?$/, '')
  const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`
  return `${baseUrl}${cleanPath}`
}

export default api