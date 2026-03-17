"use client"

import { useState } from "react"
import ResponsiveSidebar from "@/components/admin/Sidebar"

import ProductsTable from "@/components/admin/product-table"
import type { Category } from "@/types/admin"

// Sample data for demonstration
const sampleCategories: Category[] = [
  {
    name: "لباس",
    subcategories: [
      { name: "پیراهن", products: [] },
      { name: "شلوار", products: [] },
      { name: "کت", products: [] },
    ],
  },
  {
    name: "کفش",
    subcategories: [
      { name: "کفش ورزشی", products: [] },
      { name: "کفش رسمی", products: [] },
    ],
  },
  {
    name: "لوازم جانبی",
    subcategories: [
      { name: "کیف", products: [] },
      { name: "کلاه", products: [] },
      { name: "عینک", products: [] },
    ],
  },
]

export default function Page() {
  const [selectedSub, setSelectedSub] = useState<{ catIndex: number; subIndex: number } | null>(null)

  return (
    <div className="min-h-screen bg-gray-50">
     
      <div className="flex">
        <div className="flex-1 p-8 md:mr-80">
          <ProductsTable categories={sampleCategories} selectedSub={selectedSub} />
        </div>
        <ResponsiveSidebar categories={sampleCategories} onSelectSub={setSelectedSub} />
      </div>
    </div>
  )
}
