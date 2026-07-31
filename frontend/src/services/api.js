import axios from 'axios'
import { API_BASE_URL } from '../utils/constants'

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000, // 20 seconds
})

export async function fetchMetrics() {
  const res = await client.get('/metrics')
  return res.data
}

export async function fetchHealth() {
  const res = await client.get('/health')
  return res.data
}

export default client
