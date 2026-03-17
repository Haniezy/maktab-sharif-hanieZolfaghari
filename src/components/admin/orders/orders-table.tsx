"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/UI/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";

import { orderAPI } from "@/service/api";
import { Order, OrderFilter } from "@/types/admin";
import OrderDetailsModal from "./order-details-modal";

const LIMIT = 10;

const getOrderId = (order: Order) => order._id ?? "—";

const getTotalPrice = (order: Order) => {
  if (order.totalPrice == null) return "—";
  return `${Number(order.totalPrice).toLocaleString("fa-IR")} تومان`;
};

const getStatusLabel = (order: Order) =>
  order.deliveryStatus ? "تحویل شده" : "در انتظار ارسال";

const getDateLabel = (order: Order) => {
  const value = order.createdAt ?? order.updatedAt;
  if (!value) return "—";
  return new Date(value).toLocaleDateString("fa-IR");
};

const isOrderDelivered = (order: Order) => Boolean(order.deliveryStatus);

export default function OrdersTable() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeFilter, setActiveFilter] = useState<OrderFilter>("pending");

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [deliverLoading, setDeliverLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchOrders = async (targetPage = page) => {
    try {
      setLoading(true);
      setError(null);

      const res = await orderAPI.getAll({
        page: targetPage,
        limit: LIMIT,
      });

      const list = res?.data?.orders ?? res?.data ?? res?.orders ?? [];

      setOrders(Array.isArray(list) ? list : []);
      setPage(res?.page ?? targetPage);
      setTotalPages(res?.total_pages ?? 1);
      setTotal(res?.total ?? 0);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("خطا در دریافت سفارش‌ها");
      setOrders([]);
      setTotalPages(1);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(page);
  }, [page]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const delivered = isOrderDelivered(order);
      return activeFilter === "delivered" ? delivered : !delivered;
    });
  }, [orders, activeFilter]);

  const handlePrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const handleOpenOrder = async (orderId: string) => {
    try {
      setDetailsLoading(true);

      const res = await orderAPI.getById(orderId);

      const fullOrder = res?.data?.order ?? res?.data ?? res?.order ?? null;

      if (!fullOrder) {
        toast.error("جزئیات سفارش یافت نشد");
        return;
      }

      setSelectedOrder(fullOrder);
      setIsModalOpen(true);
    } catch (err) {
      console.error("Error fetching order details:", err);
      toast.error("خطا در دریافت جزئیات سفارش");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleCloseOrder = () => {
    setSelectedOrder(null);
    setIsModalOpen(false);
  };

  const handleDeliverOrder = async (orderId: string) => {
    try {
      setDeliverLoading(true);

      await orderAPI.update(orderId, {
        deliveryStatus: true,
      });

      toast.success("سفارش با موفقیت تحویل شده ثبت شد");

      handleCloseOrder();
      await fetchOrders(page);
    } catch (err) {
      console.error(err);
      toast.error("خطا در ثبت وضعیت تحویل سفارش");
    } finally {
      setDeliverLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-card flex items-center justify-center p-10">
        <div className="text-sm font-medium text-slate-500">
          در حال بارگذاری سفارش‌ها...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-card flex flex-col items-center justify-center gap-4 p-10">
        <div className="text-sm font-medium text-destructive">{error}</div>
        <Button onClick={() => fetchOrders(page)}>تلاش مجدد</Button>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="admin-card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">مدیریت سفارش‌ها</h2>
            <p className="mt-1 text-sm text-slate-500">
              مشاهده و مدیریت سفارش‌های مشتریان
            </p>
          </div>

          <div className="flex gap-2 rounded-xl border border-border bg-white p-1">
            <Button
              variant="ghost"
              onClick={() => setActiveFilter("pending")}
              className={
                activeFilter === "pending"
                  ? "!bg-[#59C087] !text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }
            >
              در انتظار ارسال
            </Button>

            <Button
              variant="ghost"
              onClick={() => setActiveFilter("delivered")}
              className={
                activeFilter === "delivered"
                  ? "!bg-[#59C087] !text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }
            >
              تحویل شده
            </Button>
          </div>
        </div>

        {detailsLoading && (
          <div className="text-sm text-slate-500">
            در حال دریافت جزئیات سفارش...
          </div>
        )}

        <div className="admin-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border bg-slate-50">
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  شناسه سفارش
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  مبلغ کل
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  وضعیت
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  تاریخ
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  عملیات
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, index) => (
                  <TableRow
                    key={getOrderId(order) || index}
                    className={`border-b border-border hover:bg-slate-50 ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                    }`}
                  >
                    <TableCell className="p-6">{getOrderId(order)}</TableCell>

                    <TableCell className="p-6">
                      {getTotalPrice(order)}
                    </TableCell>

                    <TableCell className="p-6">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isOrderDelivered(order)
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {getStatusLabel(order)}
                      </span>
                    </TableCell>

                    <TableCell className="p-6">{getDateLabel(order)}</TableCell>

                    <TableCell className="p-6">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (order._id) handleOpenOrder(order._id);
                        }}
                        className="rounded-xl"
                      >
                        مشاهده سفارش
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="py-16 text-center">
                    {activeFilter === "pending"
                      ? "سفارش در انتظار ارسالی یافت نشد"
                      : "سفارش تحویل‌شده‌ای یافت نشد"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="admin-card p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              صفحه <span className="font-bold">{page}</span> از{" "}
              <span className="font-bold">{totalPages}</span>
              <span className="mx-2 text-gray-400">|</span>
              کل سفارش‌ها: <span className="font-bold">{total}</span>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handlePrevPage}
                disabled={page === 1}
              >
                قبلی
              </Button>

              <Button
                variant="outline"
                onClick={handleNextPage}
                disabled={page === totalPages}
              >
                بعدی
              </Button>
            </div>
          </div>
        </div>
      </div>

      <OrderDetailsModal
        isOpen={isModalOpen}
        order={selectedOrder}
        onClose={handleCloseOrder}
        onDeliver={handleDeliverOrder}
        isSubmitting={deliverLoading}
      />
    </>
  );
}