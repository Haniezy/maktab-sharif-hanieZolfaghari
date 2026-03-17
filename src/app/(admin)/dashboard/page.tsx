"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/UI/Button"

interface Product {
  id: string
  name: string
  image: string
  categoryName: string
  subcategoryName: string
  description: string
}

interface Order {
  id: number
  userName: string
  totalAmount: number
  orderDate: string
  status: "pending" | "delivered"
}

interface StockItem {
  id: string
  name: string
  price: number
  stock: number
}

const sampleProducts: Product[] = [
  {
    id: "1",
    name: "پیراهن مردانه آبی",
    image: "/placeholder.svg?height=80&width=80&text=پیراهن",
    categoryName: "لباس",
    subcategoryName: "پیراهن",
    description: "پیراهن مردانه با کیفیت بالا",
  },
  {
    id: "2",
    name: "شلوار جین مشکی",
    image: "/placeholder.svg?height=80&width=80&text=شلوار",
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

const sampleOrders: Order[] = [
  {
    id: 1,
    userName: "اکبر زمانی",
    totalAmount: 950000,
    orderDate: "1403/01/15",
    status: "pending",
  },
  {
    id: 2,
    userName: "رامین رحیمی",
    totalAmount: 8764300,
    orderDate: "1403/01/14",
    status: "pending",
  },
  {
    id: 3,
    userName: "ملیکا زارعی",
    totalAmount: 3324000,
    orderDate: "1403/01/13",
    status: "delivered",
  },
  {
    id: 4,
    userName: "نیکی کریمی",
    totalAmount: 1258000,
    orderDate: "1403/01/12",
    status: "delivered",
  },
  {
    id: 5,
    userName: "فریبرز عزیزا",
    totalAmount: 540000,
    orderDate: "1403/01/11",
    status: "pending",
  },
  {
    id: 6,
    userName: "سارا احمدی",
    totalAmount: 2150000,
    orderDate: "1403/01/10",
    status: "delivered",
  },
]

const sampleStock: StockItem[] = [
  { id: "1", name: "پیراهن مردانه آبی", price: 250000, stock: 15 },
  { id: "2", name: "شلوار جین مشکی", price: 180000, stock: 8 },
  { id: "3", name: "کت اسپرت قهوه‌ای", price: 420000, stock: 3 },
  { id: "4", name: "کفش ورزشی نایک", price: 650000, stock: 12 },
  { id: "5", name: "کفش چرمی مشکی", price: 380000, stock: 2 },
]

export default function DashboardPage() {
  const [products] = useState<Product[]>(sampleProducts)
  const [orders] = useState<Order[]>(sampleOrders)
  const [stock] = useState<StockItem[]>(sampleStock)

  const metrics = useMemo(() => {
    const totalProducts = products.length
    const totalOrders = orders.length
    const pendingOrders = orders.filter((order) => order.status === "pending").length
    const deliveredOrders = orders.filter((order) => order.status === "delivered").length
    const averagePurchase =
      orders.length > 0 ? Math.round(orders.reduce((sum, order) => sum + order.totalAmount, 0) / orders.length) : 0
    const lowStockProducts = stock.filter((item) => item.stock <= 5).length
    const totalRevenue = orders
      .filter((order) => order.status === "delivered")
      .reduce((sum, order) => sum + order.totalAmount, 0)

    return {
      totalProducts,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      averagePurchase,
      lowStockProducts,
      totalRevenue,
    }
  }, [products, orders, stock])

  const recentOrders = useMemo(() => {
    return orders.slice(0, 5)
  }, [orders])

  const formatPrice = (price: number) => {
    return price.toLocaleString("fa-IR")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-800 to-red-600 bg-clip-text text-transparent mb-3">
            داشبورد مدیریت
          </h1>
          <p className="text-slate-600 text-lg">نمای کلی از وضعیت فروشگاه و آمار کلیدی</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Products Card */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">تعداد کل محصولات</p>
                <p className="text-3xl font-bold mt-2">{metrics.totalProducts}</p>
              </div>
              <div className="bg-white/20 rounded-full p-3">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Average Purchase Card */}
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm font-medium">میانگین مبلغ خرید</p>
                <p className="text-2xl font-bold mt-2">{formatPrice(metrics.averagePurchase)}</p>
                <p className="text-emerald-100 text-xs">تومان</p>
              </div>
              <div className="bg-white/20 rounded-full p-3">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Total Orders Card */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">تعداد کل سفارشات</p>
                <p className="text-3xl font-bold mt-2">{metrics.totalOrders}</p>
                <div className="flex gap-4 mt-2 text-xs">
                  <span className="text-purple-100">در انتظار: {metrics.pendingOrders}</span>
                  <span className="text-purple-100">تحویل شده: {metrics.deliveredOrders}</span>
                </div>
              </div>
              <div className="bg-white/20 rounded-full p-3">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 2L3 7v11a1 1 0 001 1h12a1 1 0 001-1V7l-7-5zM6 9.5a.5.5 0 01.5-.5h7a.5.5 0 010 1h-7a.5.5 0 01-.5-.5zm.5 2.5a.5.5 0 000 1h7a.5.5 0 000-1h-7z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Low Stock Alert Card */}
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm font-medium">محصولات کم موجود</p>
                <p className="text-3xl font-bold mt-2">{metrics.lowStockProducts}</p>
                <p className="text-red-100 text-xs">موجودی کمتر از 5 عدد</p>
              </div>
              <div className="bg-white/20 rounded-full p-3">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8 border border-slate-200/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">آخرین سفارشات</h2>
            <Button className="bg-red-800 hover:bg-red-700 text-white px-6 py-2 rounded-xl transition-all duration-300">
              مشاهده همه
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl">
                  <th className="px-6 py-4 text-right text-sm font-bold text-slate-700">نام کاربر</th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-slate-700">مبلغ</th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-slate-700">تاریخ</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-slate-700">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50">
                {recentOrders.map((order, index) => (
                  <tr
                    key={order.id}
                    className={`hover:bg-slate-50 transition-all duration-200 ${index % 2 === 0 ? "bg-white" : "bg-slate-50/30"}`}
                  >
                    <td className="px-6 py-4 text-slate-800 font-medium">{order.userName}</td>
                    <td className="px-6 py-4 text-emerald-600 font-bold">{formatPrice(order.totalAmount)} تومان</td>
                    <td className="px-6 py-4 text-slate-600">{order.orderDate}</td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === "pending" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"
                        }`}
                      >
                        {order.status === "pending" ? "در انتظار" : "تحویل شده"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Updated grid to 2 columns */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-slate-200/50">
            <h3 className="text-xl font-bold text-slate-800 mb-4">آمار فروش</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">مجموع فروش:</span>
                <span className="font-bold text-emerald-600">{formatPrice(metrics.totalRevenue)} تومان</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">سفارشات امروز:</span>
                <span className="font-bold text-blue-600">{metrics.pendingOrders}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">محصولات فعال:</span>
                <span className="font-bold text-purple-600">{metrics.totalProducts}</span>
              </div>
            </div>
          </div>

          {/* New card for alerts */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-slate-200/50">
            <h3 className="text-xl font-bold text-slate-800 mb-4">هشدارها</h3>
            <div className="space-y-3">
              {metrics.lowStockProducts > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-red-800 font-medium text-sm">{metrics.lowStockProducts} محصول کم موجود</span>
                  </div>
                </div>
              )}

              {metrics.pendingOrders > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-yellow-800 font-medium text-sm">{metrics.pendingOrders} سفارش در انتظار</span>
                  </div>
                </div>
              )}

              {metrics.lowStockProducts === 0 && metrics.pendingOrders === 0 && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-green-800 font-medium text-sm">همه چیز عالی است!</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
