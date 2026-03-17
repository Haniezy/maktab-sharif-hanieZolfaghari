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


// Product API calls
export const productAPI = {
  // Get all products (supports pagination/filtering)
  getAll: async (params?: {
    page?: number
    limit?: number
    category?: string
    subcategory?: string
    search?: string
  }) => {
  
    console.log("PRODUCT API PARAMS:", params)
  
    const response = await api.get("/api/products", {
      params
    })
  
    return response.data
  },
  
  

  // Get product by ID
  getById: async (id: string) => {
    const response = await api.get(`/api/products/${id}`)
    return response.data
  },

  // Create new product
  create: async (productData: any) => {
    const response = await api.post("/api/products", productData)
    return response.data
  },

  // Update product
  update: async (id: string, productData: any) => {
    const isFormData = productData instanceof FormData
  
    const response = await api.patch(`/api/products/${id}`, productData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
    })
  
    return response.data
  },

  // Delete product
  delete: async (id: string) => {
    const response = await api.delete(`/api/products/${id}`)
    return response.data
  },
}


// Category API calls
export const categoryAPI = {
  // Get all categories
  getAll: async () => {
    const response = await api.get("/api/categories")
    return response.data
  },

  // Get category by ID
  getById: async (id: string) => {
    const response = await api.get(`/api/categories/${id}`)
    return response.data
  },

  // Create new category
  create: async (categoryData: any) => {
    const response = await api.post("/api/categories", categoryData)
    return response.data
  },

  // Update category
  update: async (id: string, categoryData: any) => {
    const response = await api.patch(`/api/categories/${id}`, categoryData)
    return response.data
  },

  // Delete category
  delete: async (id: string) => {
    const response = await api.delete(`/api/categories/${id}`)
    return response.data
  },
}

// Subcategory API calls
export const subcategoryAPI = {
  // Get all subcategories
  getAll: async (params?: GetAllSubcategoriesParams) => {
    const response = await api.get("/api/subcategories", { params })
    return response.data
  },

  // Get subcategory by ID
  getById: async (id: string) => {
    const response = await api.get(`/api/subcategories/${id}`)
    return response.data
  },

  // Create new subcategory
  create: async (subcategoryData: any) => {
    const response = await api.post("/api/subcategories", subcategoryData)
    return response.data
  },

  // Update subcategory
  update: async (id: string, subcategoryData: any) => {
    const response = await api.patch(`/api/subcategories/${id}`, subcategoryData)
    return response.data
  },

  // Delete subcategory
  delete: async (id: string) => {
    const response = await api.delete(`/api/subcategories/${id}`)
    return response.data
  },
}

// Order API calls
export const orderAPI = {
  // Get all orders
  getAll: async (params?: { page?: number; limit?: number }) => {
    const response = await api.get("/api/orders", { params })
    return response.data
  },

  // Get order by ID
  getById: async (id: string) => {
    const response = await api.get(`/api/orders/${id}`)
    return response.data
  },

  // Create new order
  create: async (orderData: any) => {
    const response = await api.post("/api/orders", orderData)
    return response.data
  },

  // Update order
  update: async (id: string, orderData: any) => {
    const response = await api.patch(`/api/orders/${id}`, orderData)
    return response.data
  },

  // Delete order
  delete: async (id: string) => {
    const response = await api.delete(`/api/orders/${id}`)
    return response.data
  },
}



export default api
