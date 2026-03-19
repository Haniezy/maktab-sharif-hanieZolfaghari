"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Package,
  ShoppingCart,
  Truck,
  AlertTriangle,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/UI/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";
import { productAPI, orderAPI } from "@/service/admin";
import type { Product, Order } from "@/types/admin";

const LOW_STOCK_THRESHOLD = 5;

const getProductId = (product: Product) => product._id ?? product.id ?? "";
const getOrderId = (order: Order) => order._id ?? order.id ?? "—";

const getOrderDate = (order: Order) => {
  const value = order.createdAt ?? order.updatedAt;
  if (!value) return "—";
  return new Date(value).toLocaleDateString("fa-IR");
};

const getOrderStatusLabel = (order: Order) =>
  order.deliveryStatus ? "تحویل شده" : "در انتظار ارسال";

const formatPrice = (value?: number | string) => {
  if (value == null || value === "") return "—";
  return `${Number(value).toLocaleString("fa-IR")} تومان`;
};

export default function DashboardOverview() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [productsRes, ordersRes] = await Promise.all([
        productAPI.getAll({ page: 1, limit: 1000 }),
        orderAPI.getAll({ page: 1, limit: 1000 }),
      ]);

      const productsList =
        productsRes?.data?.products ??
        productsRes?.data?.data?.products ??
        productsRes?.products ??
        [];

      const ordersList =
        ordersRes?.data?.orders ??
        ordersRes?.data?.data?.orders ??
        ordersRes?.orders ??
        [];

      setProducts(Array.isArray(productsList) ? productsList : []);
      setOrders(Array.isArray(ordersList) ? ordersList : []);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError("خطا در دریافت اطلاعات داشبورد");
      setProducts([]);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
      (order) => !Boolean(order.deliveryStatus)
    ).length;

    const deliveredOrders = orders.filter((order) =>
      Boolean(order.deliveryStatus)
    ).length;

    const lowStockProducts = products.filter(
      (product) => Number(product.quantity ?? 0) <= LOW_STOCK_THRESHOLD
    );

    const totalRevenue = orders
      .filter((order) => Boolean(order.deliveryStatus))
      .reduce((sum, order) => sum + Number(order.totalPrice ?? 0), 0);

    return {
      totalProducts,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      lowStockProducts,
      totalRevenue,
    };
  }, [products, orders]);

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort((a, b) => {
        const dateA = new Date(a.createdAt ?? a.updatedAt ?? 0).getTime();
        const dateB = new Date(b.createdAt ?? b.updatedAt ?? 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 5);
  }, [orders]);

  const lowStockPreview = useMemo(() => {
    return [...stats.lowStockProducts]
      .sort((a, b) => Number(a.quantity ?? 0) - Number(b.quantity ?? 0))
      .slice(0, 5);
  }, [stats.lowStockProducts]);

  if (loading) {
    return (
      <div className="admin-card flex items-center justify-center p-12">
        <div className="text-sm text-slate-500">در حال بارگذاری داشبورد...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-card flex flex-col items-center gap-4 p-12">
        <div className="text-destructive">{error}</div>
        <Button onClick={fetchDashboardData}>تلاش مجدد</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="admin-card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">نمای کلی فروشگاه</h2>
          <p className="mt-1 text-sm text-slate-500">
            وضعیت کلی محصولات، سفارش‌ها و موجودی
          </p>
        </div>

        <Link href="/orders">
          <Button className="rounded-xl !bg-[#59C087] !text-white hover:!bg-[#4eac79]">
            مشاهده سفارشات
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="کل محصولات"
          value={stats.totalProducts}
          icon={<Package className="h-6 w-6" />}
          iconClassName="bg-blue-100 text-blue-700"
        />
        <StatCard
          title="کل سفارش‌ها"
          value={stats.totalOrders}
          icon={<ShoppingCart className="h-6 w-6" />}
          iconClassName="bg-violet-100 text-violet-700"
        />
        <StatCard
          title="در انتظار ارسال"
          value={stats.pendingOrders}
          icon={<Truck className="h-6 w-6" />}
          iconClassName="bg-amber-100 text-amber-700"
        />
        <StatCard
          title="کم‌موجود"
          value={stats.lowStockProducts.length}
          icon={<AlertTriangle className="h-6 w-6" />}
          iconClassName="bg-rose-100 text-rose-700"
        />
        <StatCard
          title="فروش کل"
          value={formatPrice(stats.totalRevenue)}
          icon={<Wallet className="h-6 w-6" />}
          iconClassName="bg-emerald-100 text-emerald-700"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="admin-card overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h3 className="font-bold text-slate-800">آخرین سفارش‌ها</h3>
              <p className="mt-1 text-sm text-slate-500">
                جدیدترین سفارش‌های ثبت‌شده در فروشگاه
              </p>
            </div>

            <Link href="/orders">
              <Button variant="outline" className="rounded-xl">
                همه سفارش‌ها
              </Button>
            </Link>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-b border-border bg-slate-50">
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  شناسه
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  مبلغ
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  وضعیت
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  تاریخ
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order, index) => (
                  <TableRow
                    key={getOrderId(order) || index}
                    className={`border-b border-border hover:bg-slate-50 ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                    }`}
                  >
                    <TableCell className="p-4 text-sm text-slate-700">
                      {getOrderId(order)}
                    </TableCell>

                    <TableCell className="p-4 text-sm font-medium text-slate-700">
                      {formatPrice(order.totalPrice)}
                    </TableCell>

                    <TableCell className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.deliveryStatus
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {getOrderStatusLabel(order)}
                      </span>
                    </TableCell>

                    <TableCell className="p-4 text-sm text-slate-600">
                      {getOrderDate(order)}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-10 text-center text-sm text-slate-500"
                  >
                    سفارشی برای نمایش وجود ندارد
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-6">
          <div className="admin-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h3 className="font-bold text-slate-800">هشدار موجودی</h3>
                <p className="mt-1 text-sm text-slate-500">
                  کالاهایی که موجودی پایینی دارند
                </p>
              </div>

              <Link href="/stock">
                <Button variant="outline" className="rounded-xl">
                  مدیریت
                </Button>
              </Link>
            </div>

            <div className="space-y-3 p-5">
              {lowStockPreview.length > 0 ? (
                lowStockPreview.map((product) => (
                  <div
                    key={getProductId(product)}
                    className="rounded-2xl border border-rose-100 bg-rose-50 p-4"
                  >
                    <div className="line-clamp-2 text-sm font-semibold text-slate-800">
                      {product.name ?? "—"}
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="text-slate-500">موجودی فعلی</span>
                      <span className="font-bold text-rose-700">
                        {product.quantity ?? 0} عدد
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">
                  همه محصولات وضعیت موجودی مناسبی دارند.
                </div>
              )}
            </div>
          </div>

          <div className="admin-card p-5">
            <h3 className="font-bold text-slate-800">دسترسی سریع</h3>
            <p className="mt-1 text-sm text-slate-500">
              رفتن سریع به بخش‌های مهم پنل
            </p>

            <div className="mt-4 grid gap-3">
              <Link href="/products">
                <Button
                  variant="outline"
                  className="w-full justify-center rounded-xl"
                >
                  مدیریت محصولات
                </Button>
              </Link>

              <Link href="/orders">
                <Button
                  variant="outline"
                  className="w-full justify-center rounded-xl"
                >
                  بررسی سفارش‌ها
                </Button>
              </Link>

              <Link href="/stock">
                <Button
                  variant="outline"
                  className="w-full justify-center rounded-xl"
                >
                  قیمت و موجودی
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  iconClassName,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconClassName: string;
}) {
  return (
    <div className="admin-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-xl font-bold text-slate-800">{value}</p>
        </div>

        <div className={`rounded-2xl p-3 ${iconClassName}`}>{icon}</div>
      </div>
    </div>
  );
}