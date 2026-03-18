"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import ProductsTable from "@/components/admin/products/product-table";

export default function ProductsPage() {
  const searchParams = useSearchParams();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setSearchQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  return (
    <ProductsTable
      selectedCategoryId={selectedCategoryId}
      selectedSubcategoryId={selectedSubcategoryId}
      searchQuery={searchQuery}
      onSelectCategory={(categoryId) => {
        setSelectedCategoryId(categoryId);
        setSelectedSubcategoryId(null);
      }}
      onSelectSubcategory={(subcategoryId) => {
        setSelectedSubcategoryId(subcategoryId);
      }}
      onResetFilters={() => {
        setSelectedCategoryId(null);
        setSelectedSubcategoryId(null);
      }}
    />
  );
}