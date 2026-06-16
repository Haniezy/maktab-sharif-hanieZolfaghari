import { Product } from "./admin";

export type GroupedProducts = {
  categoryId: string;
  categoryName: string;
  products: Product[];
};