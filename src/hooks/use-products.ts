"use client"

import { useReducer } from "react"
import type { Product } from "../types/admin"

interface ProductsState {
  products: Product[]
  isLoading: boolean
  selectedProduct: Product | null
}

type ProductsAction =
  | { type: "SET_PRODUCTS"; payload: Product[] }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "SET_SELECTED"; payload: Product | null }
  | { type: "SET_LOADING"; payload: boolean }

const initialState: ProductsState = {
  products: [],
  isLoading: false,
  selectedProduct: null,
}

function productsReducer(state: ProductsState, action: ProductsAction): ProductsState {
  switch (action.type) {
    case "SET_PRODUCTS":
      return { ...state, products: action.payload }
    case "ADD_PRODUCT":
      return { ...state, products: [...state.products, action.payload] }
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((p) => (p.id === action.payload.id ? action.payload : p)),
      }
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      }
    case "SET_SELECTED":
      return { ...state, selectedProduct: action.payload }
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    default:
      return state
  }
}

export function useProducts() {
  const [state, dispatch] = useReducer(productsReducer, initialState)

  const setProducts = (products: Product[]) => {
    dispatch({ type: "SET_PRODUCTS", payload: products })
  }

  const addProduct = (product: Product) => {
    dispatch({ type: "ADD_PRODUCT", payload: product })
  }

  const updateProduct = (id: string, productData: Omit<Product, "id">) => {
    const updatedProduct = { ...productData, id }
    dispatch({ type: "UPDATE_PRODUCT", payload: updatedProduct })
  }

  const deleteProduct = (id: string) => {
    dispatch({ type: "DELETE_PRODUCT", payload: id })
  }

  const setSelectedProduct = (product: Product | null) => {
    dispatch({ type: "SET_SELECTED", payload: product })
  }

  const setLoading = (loading: boolean) => {
    dispatch({ type: "SET_LOADING", payload: loading })
  }

  return {
    ...state,
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    setSelectedProduct,
    setLoading,
  }
}
