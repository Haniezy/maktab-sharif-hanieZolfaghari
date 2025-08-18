"use client"

import { useState } from "react"
import { Button } from "@/components/UI/Button"

type OrderStatus = "pending" | "delivered"

interface Order {
  id: number
  userName: string
  totalAmount: number
  orderDate: string
  status: OrderStatus
}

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

export default function OrdersPage() {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>("pending")

  const filteredOrders = sampleOrders.filter((order) => order.status === selectedStatus)

  const formatPrice = (price: number) => {
    return price.toLocaleString("fa-IR")
  }

  const handleReview = (orderId: number) => {
    console.log("[v0] Review order:", orderId)
  }

  const handleEdit = (orderId: number) => {
    console.log("[v0] Edit order:", orderId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-800 to-red-600 bg-clip-text text-transparent mb-3">
            مدیریت سفارش ها
          </h1>
          <p className="text-slate-600 text-lg">مدیریت و بررسی سفارشات مشتریان</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8 border border-slate-200/50">
          <div className="flex gap-12">
            <label className="flex items-center gap-4 cursor-pointer group">
              <div className="relative">
                <input
                  type="radio"
                  name="orderStatus"
                  value="pending"
                  checked={selectedStatus === "pending"}
                  onChange={(e) => setSelectedStatus(e.target.value as OrderStatus)}
                  className="w-6 h-6 text-red-600 border-2 border-slate-300 focus:ring-red-500 focus:ring-2 transition-all duration-200"
                />
              </div>
              <span className="text-lg font-semibold text-slate-700 group-hover:text-red-600 transition-all duration-300">
                سفارش های در انتظار ارسال
              </span>
            </label>

            <label className="flex items-center gap-4 cursor-pointer group">
              <div className="relative">
                <input
                  type="radio"
                  name="orderStatus"
                  value="delivered"
                  checked={selectedStatus === "delivered"}
                  onChange={(e) => setSelectedStatus(e.target.value as OrderStatus)}
                  className="w-6 h-6 text-red-600 border-2 border-slate-300 focus:ring-red-500 focus:ring-2 transition-all duration-200"
                />
              </div>
              <span className="text-lg font-semibold text-slate-700 group-hover:text-red-600 transition-all duration-300">
                سفارش های تحویل داده شده
              </span>
            </label>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-slate-200/50">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-red-800 via-red-700 to-red-800">
                  <th className="px-8 py-6 text-right text-sm font-bold text-white uppercase tracking-wider border-l border-red-600/30">
                    نام کاربر
                  </th>
                  <th className="px-8 py-6 text-right text-sm font-bold text-white uppercase tracking-wider border-l border-red-600/30">
                    مجموع مبلغ
                  </th>
                  <th className="px-8 py-6 text-right text-sm font-bold text-white uppercase tracking-wider border-l border-red-600/30">
                    زمان ثبت سفارش
                  </th>
                  <th className="px-8 py-6 text-center text-sm font-bold text-white uppercase tracking-wider">
                    عملیات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50">
                {filteredOrders.map((order, index) => (
                  <tr
                    key={order.id}
                    className={`hover:bg-gradient-to-r hover:from-red-50 hover:to-slate-50 transition-all duration-300 transform hover:scale-[1.01] hover:shadow-lg ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                    }`}
                  >
                    <td className="px-8 py-6 whitespace-nowrap border-l border-slate-200/50">
                      <div className="text-lg font-bold text-slate-800 hover:text-red-700 transition-colors duration-200">
                        {order.userName}
                      </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap border-l border-slate-200/50">
                      <div className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                        {formatPrice(order.totalAmount)} تومان
                      </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap border-l border-slate-200/50">
                      <div className="text-lg font-medium text-slate-600">{order.orderDate}</div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap text-center">
                      <div className="flex gap-3 justify-center">
                        <Button
                          onClick={() => handleReview(order.id)}
                          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl border-0"
                        >
                          بررسی سفارش
                        </Button>
                        <Button
                          onClick={() => handleEdit(order.id)}
                          className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl border-0"
                        >
                          ویرایش
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Enhanced empty state */}
          {filteredOrders.length === 0 && (
            <div className="text-center py-16">
              <div className="text-slate-500 text-xl font-medium">هیچ سفارشی در این دسته‌بندی یافت نشد</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
