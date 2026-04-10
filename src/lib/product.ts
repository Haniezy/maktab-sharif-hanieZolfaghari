import { API_BASE_URL } from "@/service/api";
import type { Product } from "@/types/admin";

type ProductWithImages = Product & {
  images?: string[];
};

export function getProductId(product: Product): string {
  return product._id ?? product.id ?? "";
}

export function getProductName(product: Product): string {
  return product.name ?? "بدون نام";
}

export function getProductPrice(product: Product): string {
  return Number(product.price ?? 0).toLocaleString("fa-IR");
}

export function getProductImage(product: Product): string {
  if (typeof product.thumbnail === "string" && product.thumbnail.trim()) {
    if (product.thumbnail.startsWith("http")) return product.thumbnail;
    return `${API_BASE_URL}/images/products/thumbnails/${product.thumbnail}`;
  }

  const productWithImages = product as ProductWithImages;
  const firstImage =
    Array.isArray(productWithImages.images) && productWithImages.images.length > 0
      ? productWithImages.images[0]
      : "";

  if (typeof firstImage === "string" && firstImage.trim()) {
    if (firstImage.startsWith("http")) return firstImage;
    return `${API_BASE_URL}/images/products/images/${firstImage}`;
  }

  return "";
}

export function getCategoryName(product: Product): string {
  if (typeof product.category === "object" && product.category) {
    return product.category.name ?? product.category.title ?? "دسته‌بندی";
  }

  return product.categoryName ?? "دسته‌بندی";
}

export function getSubcategoryName(product: Product): string {
  if (typeof product.subcategory === "object" && product.subcategory) {
    return product.subcategory.name ?? product.subcategory.title ?? "زیرگروه";
  }

  return product.subcategoryName ?? "زیرگروه";
}