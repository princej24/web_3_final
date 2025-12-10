import axios from 'axios'

const api = axios.create({
  baseURL: typeof window !== 'undefined' ? '' : 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' }
})

export default api
