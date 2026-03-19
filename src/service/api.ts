import { GetAllSubcategoriesParams } from "@/types/admin"
import axios from "axios"

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL
})

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  // اگر FormData بود، اجازه بده axios خودش Content-Type بزنه
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"]
  }

  return config
})






export default api
