export interface Product {
  id: string
  name: string
  image?: string
  categoryName: string
  subcategoryName: string
  description?: string
}

export interface SubCategory {
  name: string
  products: Product[]
}

export interface Category {
  name: string
  subcategories: SubCategory[]
}
