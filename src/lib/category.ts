import type {
    CategoryOption,
    Product,
    SubcategoryOption,
  } from "@/types/admin";
  
  export const getCategoryId = (category: CategoryOption): string => {
    return category._id ?? category.id ?? "";
  };
  
  export const getCategoryName = (category: CategoryOption): string => {
    return category.name ?? category.title ?? "بدون نام";
  };
  
  export const getSubcategoryId = (subcategory: SubcategoryOption): string => {
    return subcategory._id ?? subcategory.id ?? "";
  };
  
  export const getSubcategoryName = (
    subcategory: SubcategoryOption
  ): string => {
    return subcategory.name ?? subcategory.title ?? "بدون نام";
  };
  
  export const getProductSubcategoryId = (product: Product): string => {
    if (typeof product.subcategory === "string") return product.subcategory;
  
    if (product.subcategory && typeof product.subcategory === "object") {
      return product.subcategory._id ?? product.subcategory.id ?? "";
    }
  
    return product.subcategoryId ?? "";
  };