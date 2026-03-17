"use client";

import { Button } from "@/components/UI/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";
import { Order, OrderDetailsModalProps, OrderProduct } from "@/types/admin";
import { X } from "lucide-react";

const formatDate = (value?: string) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("fa-IR");
};

const formatPrice = (value?: number) => {
  if (value == null) return "—";
  return `${Number(value).toLocaleString("fa-IR")} تومان`;
};

const getExpectedDeliveryDate = (order: Order) =>
  formatDate(order.deliveryDate);

const getActualDeliveredDate = (order: Order) => formatDate(order.updatedAt);

const getOrderProducts = (order: Order) =>
  Array.isArray(order.products) ? order.products : [];

const getOrderUserLabel = (order: Order) => {
  if (!order.user) return "—";

  if (typeof order.user === "string") {
    return order.user;
  }

  const fullName = `${order.user.firstname ?? ""} ${
    order.user.lastname ?? ""
  }`.trim();

  return fullName || order.user.username || order.user._id || "—";
};

const getOrderUserAddress = (order: Order) => {
  if (!order.user || typeof order.user === "string") return "—";
  return order.user.address ?? "—";
};

const getOrderUserPhone = (order: Order) => {
  if (!order.user || typeof order.user === "string") return "—";
  return order.user.phoneNumber ?? "—";
};

const getProductLabel = (item: OrderProduct) => {
  if (!item.product) return "—";

  if (typeof item.product === "string") {
    return item.product;
  }

  return item.product.name ?? item.product._id ?? "—";
};

const getProductPrice = (item: OrderProduct) => {
  if (!item.product || typeof item.product === "string") return "—";
  return formatPrice(item.product.price);
};

export default function OrderDetailsModal({
  order,
  isOpen,
  onClose,
  onDeliver,
  isSubmitting = false,
}: OrderDetailsModalProps) {
  if (!isOpen || !order) return null;

  const isDelivered = Boolean(order.deliveryStatus);
  const products = getOrderProducts(order);

  const handleDeliverClick = () => {
    if (order._id) {
      onDeliver(order._id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-border bg-white shadow-xl">
        
        {/* header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-slate-800">
            جزئیات سفارش
          </h2>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-9 w-9 rounded-full p-0 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-6 p-6">

          {/* user info */}
          <div className="grid gap-3 text-sm text-slate-700 md:grid-cols-2">

            <div>
              <span className="font-semibold">نام مشتری: </span>
              {getOrderUserLabel(order)}
            </div>

            <div>
              <span className="font-semibold">تلفن: </span>
              {getOrderUserPhone(order)}
            </div>

            <div className="md:col-span-2">
              <span className="font-semibold">آدرس: </span>
              {getOrderUserAddress(order)}
            </div>

            <div>
              <span className="font-semibold">زمان سفارش: </span>
              {formatDate(order.createdAt)}
            </div>

            <div>
              <span className="font-semibold">
                {!isDelivered
                  ? "زمان تحویل مورد انتظار: "
                  : "زمان واقعی تحویل: "}
              </span>

              {!isDelivered
                ? getExpectedDeliveryDate(order)
                : getActualDeliveredDate(order)}
            </div>
          </div>

          {/* products table */}
          <div className="overflow-hidden rounded-xl border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead className="p-4 text-right font-bold text-slate-700">
                    کالا
                  </TableHead>

                  <TableHead className="p-4 text-right font-bold text-slate-700">
                    قیمت
                  </TableHead>

                  <TableHead className="p-4 text-right font-bold text-slate-700">
                    تعداد
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {products.length > 0 ? (
                  products.map((item, index) => (
                    <TableRow
                      key={item._id ?? index}
                      className="border-b border-border hover:bg-slate-50"
                    >
                      <TableCell>{getProductLabel(item)}</TableCell>
                      <TableCell>{getProductPrice(item)}</TableCell>
                      <TableCell>{item.count ?? "—"}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="py-10 text-center">
                      محصولی یافت نشد
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* action */}
          {!isDelivered ? (
            <div className="flex justify-center pt-2">
              <Button
                onClick={handleDeliverClick}
                disabled={isSubmitting}
                className="rounded-xl bg-green-600 px-10 py-3 text-white hover:bg-green-700 disabled:bg-green-300"
              >
                {isSubmitting ? "در حال ثبت..." : "ثبت تحویل سفارش"}
              </Button>
            </div>
          ) : (
            <div className="text-center text-sm text-slate-600">
              <span className="font-semibold">زمان واقعی تحویل: </span>
              {getActualDeliveredDate(order)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}