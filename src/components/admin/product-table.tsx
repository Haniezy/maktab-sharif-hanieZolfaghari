"use client"

import { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import { Button } from "@/components/UI/Button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table"
import { useProducts } from "@/hooks/use-products"
import type { Product, Category } from "@/types/admin"
import ProductModal from "./product-modal"

interface ProductsTableProps {
  categories: Category[]
  selectedSub: { catIndex: number; subIndex: number } | null
}

const sampleProducts: Product[] = [
  {
    id: "1",
    name: "پیراهن مردانه آبی",
    image: "/image/19 Jaw-Dropping Sweater and Skirt Outfit Ideas You Must Try Now _ Kbeauty Addiction.jfif",
    categoryName: "لباس",
    subcategoryName: "پیراهن",
    description: "پیراهن مردانه با کیفیت بالا",
  },
  {
    id: "2",
    name: "شلوار جین مشکی",
    image: "/image/vecteezy_ai-generated-colorful-lipstick-png-isolated-on-transparent_37279600.png",
    categoryName: "لباس",
    subcategoryName: "شلوار",
    description: "شلوار جین راحت و شیک",
  },
  {
    id: "3",
    name: "کت اسپرت قهوه‌ای",
    image: "/placeholder.svg?height=80&width=80&text=کت",
    categoryName: "لباس",
    subcategoryName: "کت",
    description: "کت اسپرت مناسب برای مهمانی",
  },
  {
    id: "4",
    name: "کفش ورزشی نایک",
    image: "/placeholder.svg?height=80&width=80&text=کفش",
    categoryName: "کفش",
    subcategoryName: "کفش ورزشی",
    description: "کفش ورزشی راحت و با دوام",
  },
  {
    id: "5",
    name: "کفش چرمی مشکی",
    image: "/placeholder.svg?height=80&width=80&text=چرمی",
    categoryName: "کفش",
    subcategoryName: "کفش رسمی",
    description: "کفش چرمی مناسب برای محیط کار",
  },
]

export default function ProductsTable({ categories, selectedSub }: ProductsTableProps) {
  const { products, setProducts, deleteProduct, addProduct, updateProduct } = useProducts()
  const [isInitialized, setIsInitialized] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  useEffect(() => {
    if (!isInitialized) {
      setProducts(sampleProducts)
      setIsInitialized(true)
    }
  }, [isInitialized, setProducts])

  const filteredProducts = useMemo(() => {
    if (selectedSub && categories.length > 0) {
      const categoryName = categories[selectedSub.catIndex]?.name
      const subcategoryName = categories[selectedSub.catIndex]?.subcategories[selectedSub.subIndex]?.name

      if (categoryName && subcategoryName) {
        return products.filter(
          (product) => product.categoryName === categoryName && product.subcategoryName === subcategoryName,
        )
      }
    }
    return products
  }, [selectedSub, products, categories])

  const handleDelete = (productId: string) => {
    if (confirm("آیا از حذف این محصول اطمینان دارید؟")) {
      deleteProduct(productId)
    }
  }

  const handleAddProduct = () => {
    setEditingProduct(null)
    setIsModalOpen(true)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }

  const handleSaveProduct = (productData: Omit<Product, "id"> & { id?: string }) => {
    if (productData.id) {
      // Edit existing product
      updateProduct(productData.id, productData)
    } else {
      // Add new product
      addProduct({
        ...productData,
        id: Date.now().toString(),
      })
    }
  }

  const getTableTitle = () => {
    if (selectedSub && categories.length > 0) {
      const categoryName = categories[selectedSub.catIndex]?.name
      const subcategoryName = categories[selectedSub.catIndex]?.subcategories[selectedSub.subIndex]?.name
      if (categoryName && subcategoryName) {
        return `محصولات ${subcategoryName} - ${categoryName}`
      }
    }
    return "مدیریت کالاها"
  }

  return (
    <div className="space-y-8 p-6">
      <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{getTableTitle()}</h1>
          <p className="text-gray-600">مدیریت و نمایش محصولات فروشگاه</p>
        </div>
        <Button
          onClick={handleAddProduct}
          className="bg-red-800 hover:bg-red-700 text-white px-8 py-3 rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg transform font-semibold"
        >
          + افزودن کالا
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden backdrop-blur-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-gradient-to-r from-gray-900 to-gray-800 border-none">
              <TableHead className="text-right font-bold text-white p-6 text-lg">تصویر</TableHead>
              <TableHead className="text-right font-bold text-white p-6 text-lg">نام کالا</TableHead>
              <TableHead className="text-right font-bold text-white p-6 text-lg">دسته بندی</TableHead>
              <TableHead className="text-right font-bold text-white p-6 text-lg">عملیات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <TableRow
                  key={product.id}
                  className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 transition-all duration-300 ease-in-out hover:shadow-md transform hover:scale-[1.01] ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  }`}
                >
                  <TableCell className="p-6">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-gray-100 flex items-center justify-center">
                      {product.image ? (
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={80}
                          height={80}
                          className="object-cover transition-transform duration-300 hover:scale-110"
                          onError={(e) => {
                            const target = e.currentTarget
                            target.style.display = "none"
                            const parent = target.parentElement
                            if (parent) {
                              parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 text-xs font-medium">${product.name.slice(0, 8)}</div>`
                            }
                          }}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 text-xs font-medium">
                          {product.name.slice(0, 8)}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="p-6">
                    <span className="font-bold text-gray-900 text-lg hover:text-red-800 transition-colors duration-200">
                      {product.name}
                    </span>
                  </TableCell>
                  <TableCell className="p-6">
                    <div className="space-y-1">
                      <div className="font-bold text-gray-800 text-base">{product.categoryName}</div>
                      <div className="text-gray-600 text-sm bg-gray-100 px-3 py-1 rounded-full inline-block">
                        {product.subcategoryName}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="p-6">
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditProduct(product)}
                        className="text-blue-700 border-blue-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 font-semibold px-4 py-2 rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 bg-transparent"
                      >
                        ویرایش
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(product.id)}
                        className="text-red-700 border-red-300 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 font-semibold px-4 py-2 rounded-lg shadow-sm hover:shadow-md transform hover:scale-105"
                      >
                        حذف
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-16">
                  <div className="text-gray-500 text-lg font-medium">
                    {selectedSub ? "محصولی در این دسته‌بندی یافت نشد" : "محصولی یافت نشد"}
                  </div>
                  <div className="text-gray-400 text-sm mt-2">برای شروع، محصول جدید اضافه کنید</div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="bg-gradient-to-r from-red-50 to-gray-50 rounded-xl p-6 border border-red-100 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold text-gray-800">
            تعداد کل محصولات: <span className="text-red-800 text-2xl">{filteredProducts.length}</span>
          </div>
          <div className="text-sm text-gray-600 bg-white px-4 py-2 rounded-lg shadow-sm">آخرین به‌روزرسانی: امروز</div>
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        product={editingProduct}
        categories={categories}
      />
    </div>
  )
}
