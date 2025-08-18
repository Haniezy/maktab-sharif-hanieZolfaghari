"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/UI/Button"
import { Input } from "@/components/UI/Input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table"

interface StockItem {
  id: number
  name: string
  price: number
  stock: number
}

const initialStockData: StockItem[] = [
  { id: 1, name: "پیراهن آبی مردانه", price: 250000, stock: 15 },
  { id: 2, name: "شلوار جین مشکی", price: 180000, stock: 8 },
  { id: 3, name: "کت قهوه‌ای چرمی", price: 450000, stock: 5 },
  { id: 4, name: "کفش اسپرت سفید", price: 320000, stock: 12 },
  { id: 5, name: "کفش چرمی مشکی", price: 380000, stock: 7 },
]

export default function StockPage() {
  const [stockData, setStockData] = useState<StockItem[]>(initialStockData)
  const [editingCell, setEditingCell] = useState<{ id: number; field: "price" | "stock" } | null>(null)
  const [tempValue, setTempValue] = useState<string>("")

  const handleCellClick = (id: number, field: "price" | "stock", currentValue: number) => {
    setEditingCell({ id, field })
    setTempValue(currentValue.toString())
  }

  const handleCellSave = () => {
    if (!editingCell) return

    const numericValue = Number.parseInt(tempValue.replace(/,/g, ""))
    if (isNaN(numericValue)) return

    setStockData((prev) =>
      prev.map((item) => (item.id === editingCell.id ? { ...item, [editingCell.field]: numericValue } : item)),
    )
    setEditingCell(null)
    setTempValue("")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCellSave()
    } else if (e.key === "Escape") {
      setEditingCell(null)
      setTempValue("")
    }
  }

  const formatPrice = (price: number) => {
    return price.toLocaleString("fa-IR")
  }

  const handleSaveAll = () => {
    console.log("Saving stock data:", stockData)
    alert("تغییرات ذخیره شد!")
  }

  return (
    <div className="space-y-8 p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">مدیریت موجودی و قیمت‌ها</h1>
          <p className="text-gray-600">ویرایش قیمت و موجودی محصولات فروشگاه</p>
        </div>
        <Button
          onClick={handleSaveAll}
          className="bg-red-800 hover:bg-red-700 text-white px-8 py-3 rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg transform font-semibold"
        >
          ذخیره تغییرات
        </Button>
      </div>

      {/* Stock Table */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden backdrop-blur-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-gradient-to-r from-gray-900 to-gray-800 border-none">
              <TableHead className="text-right font-bold text-white p-6 text-lg w-[60%]">کالا</TableHead>
              <TableHead className="text-center font-bold text-white p-6 text-lg">قیمت (تومان)</TableHead>
              <TableHead className="text-center font-bold text-white p-6 text-lg">موجودی</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stockData.map((item, index) => (
              <TableRow
                key={item.id}
                className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 transition-all duration-300 ease-in-out hover:shadow-md transform hover:scale-[1.01] ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                }`}
              >
                {/* Product Name */}
                <TableCell className="text-right px-6 py-6">
                  <span className="font-bold text-gray-900 text-lg hover:text-red-800 transition-colors duration-200">
                    {item.name}
                  </span>
                </TableCell>

                {/* Price Cell */}
                <TableCell className="text-center px-6 py-6">
                  {editingCell?.id === item.id && editingCell?.field === "price" ? (
                    <Input
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      onBlur={handleCellSave}
                      onKeyDown={handleKeyPress}
                      className="text-center border-2 border-red-500 focus:border-red-600 rounded-lg shadow-sm"
                      autoFocus
                    />
                  ) : (
                    <div
                      onClick={() => handleCellClick(item.id, "price", item.price)}
                      className="cursor-pointer hover:bg-red-50 rounded-lg px-4 py-3 transition-all duration-300 font-semibold text-gray-800 hover:text-red-800 hover:shadow-md transform hover:scale-105 border border-transparent hover:border-red-200"
                    >
                      {formatPrice(item.price)}
                    </div>
                  )}
                </TableCell>

                {/* Stock Cell */}
                <TableCell className="text-center px-6 py-6">
                  {editingCell?.id === item.id && editingCell?.field === "stock" ? (
                    <Input
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      onBlur={handleCellSave}
                      onKeyDown={handleKeyPress}
                      className="text-center border-2 border-red-500 focus:border-red-600 rounded-lg shadow-sm"
                      autoFocus
                    />
                  ) : (
                    <div
                      onClick={() => handleCellClick(item.id, "stock", item.stock)}
                      className="cursor-pointer hover:bg-red-50 rounded-lg px-4 py-3 transition-all duration-300 font-semibold text-gray-800 hover:text-red-800 hover:shadow-md transform hover:scale-105 border border-transparent hover:border-red-200"
                    >
                      {item.stock} عدد
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Instructions */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200 shadow-sm">
        <div className="flex items-start space-x-3 space-x-reverse">
          <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">!</span>
          </div>
          <div>
            <p className="font-bold text-blue-900 mb-3 text-lg">راهنمای استفاده:</p>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-center space-x-2 space-x-reverse">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>برای ویرایش قیمت یا موجودی، روی سلول مورد نظر کلیک کنید</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>برای ذخیره تغییرات، Enter بزنید یا خارج از سلول کلیک کنید</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>برای لغو تغییرات، Escape بزنید</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span>پس از اتمام ویرایش‌ها، دکمه "ذخیره تغییرات" را بزنید</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
