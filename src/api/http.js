import axios from 'axios'
import { API_URL } from './config.js'

// Общий экземпляр axios для запросов к серверу.
export const http = axios.create({ baseURL: API_URL, timeout: 4000 })
