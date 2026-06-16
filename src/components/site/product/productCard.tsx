import Image from "next/image";
import Link from "next/link";

import type { ProductCardProps } from "@/types/cart";
import {
  getProductId,
  getProductImage,
  getProductName,
  getProductPrice,
} from "@/lib/product";



export default function ProductCard({ product }: ProductCardProps) {
  const id = getProductId(product);
  const name = getProductName(product);
  const price = getProductPrice(product);
  const image = getProductImage(product);

  return (
    <Link
      href={`/products/${id}`}
      className="group block rounded-3xl border border-border bg-card p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-4 rounded-[24px] border border-border/60 bg-[linear-gradient(180deg,#ffffff_0%,#f7faf7_100%)] p-3">
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-contain p-4 transition duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 20vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
              بدون تصویر
            </div>
          )}
        </div>
      </div>

      <div className="text-right">
        <p className="mb-2 text-xs font-medium text-primary">محصول منتخب</p>

        <h3 className="mb-3 line-clamp-2 min-h-12 text-sm font-semibold leading-6 text-foreground">
          {name}
        </h3>

        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            مشاهده
          </span>

          <p className="text-sm font-bold text-foreground">{price} تومان</p>
        </div>
      </div>
    </Link>
  );
}