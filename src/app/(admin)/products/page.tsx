"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/UI/Button";
import ProductsTable from "@/components/admin/products/product-table";
import CategoriesTable from "@/components/admin/categories/categories-table";
import SubcategoriesTable from "@/components/admin/categories/subcategories-table";

type AdminTab = "products" | "categories" | "subcategories";

export default function ProductsPage() {
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<AdminTab>("products");

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<
    string | null
  >(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setSearchQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  const renderTabContent = () => {
    switch (activeTab) {
      case "categories":
        return <CategoriesTable />;

      case "subcategories":
        return <SubcategoriesTable />;

      case "products":
      default:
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
  };

  return (
    <div className="space-y-6">
      <div className="admin-card p-4">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeTab === "products" ? "default" : "outline"}
            onClick={() => setActiveTab("products")}
            className={
              activeTab === "products"
                ? "!bg-[#59C087] !text-white hover:!bg-[#4eac79]"
                : "border-border bg-white text-slate-700 hover:bg-slate-50"
            }
          >
            محصولات
          </Button>

          <Button
            variant={activeTab === "categories" ? "default" : "outline"}
            onClick={() => setActiveTab("categories")}
            className={
              activeTab === "categories"
                ? "!bg-[#59C087] !text-white hover:!bg-[#4eac79]"
                : "border-border bg-white text-slate-700 hover:bg-slate-50"
            }
          >
            دسته‌بندی‌ها
          </Button>

          <Button
            variant={activeTab === "subcategories" ? "default" : "outline"}
            onClick={() => setActiveTab("subcategories")}
            className={
              activeTab === "subcategories"
                ? "!bg-[#59C087] !text-white hover:!bg-[#4eac79]"
                : "border-border bg-white text-slate-700 hover:bg-slate-50"
            }
          >
            زیردسته‌ها
          </Button>
        </div>
      </div>

      {renderTabContent()}
    </div>
  );
}