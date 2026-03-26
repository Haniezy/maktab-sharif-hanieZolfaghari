import Link from "next/link";

import { API_BASE_URL } from "@/service/api";
import type { Product } from "@/types/admin";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const getProductId = () => {
    return product._id ?? product.id ?? "";
  };

  const getProductName = () => {
    return product.name ?? "بدون نام";
  };

  const getProductPrice = () => {
    const price = Number(product.price ?? 0);
    return price.toLocaleString("fa-IR");
  };

  const getProductImage = () => {
    if (typeof product.thumbnail === "string" && product.thumbnail.trim()) {
      if (product.thumbnail.startsWith("http")) return product.thumbnail;
      return `${API_BASE_URL}/images/products/thumbnails/${product.thumbnail}`;
    }

    const firstImage =
      Array.isArray((product as Product & { images?: string[] }).images) &&
      (product as Product & { images?: string[] }).images!.length > 0
        ? (product as Product & { images?: string[] }).images![0]
        : "";

    if (typeof firstImage === "string" && firstImage.trim()) {
      if (firstImage.startsWith("http")) return firstImage;
      return `${API_BASE_URL}/images/products/images/${firstImage}`;
    }

    return "";
  };

  const id = getProductId();
  const name = getProductName();
  const price = getProductPrice();
  const image = getProductImage();

  return (
    <Link
      href={`/products/${id}`}
      className="block rounded-2xl border border-gray-200 bg-white p-4 transition hover:shadow-sm"
    >
      <div className="mb-4 flex h-44 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
        {image ? (
          <img src={image} alt={name} className="h-full w-full object-cover" />
        ) : (
          <span className="text-sm text-gray-400">بدون تصویر</span>
        )}
      </div>

      <h3 className="mb-2 line-clamp-2 min-h-12 text-sm font-medium text-gray-900">
        {name}
      </h3>

      <p className="text-sm font-bold text-gray-800">{price} تومان</p>
    </Link>
  );
}