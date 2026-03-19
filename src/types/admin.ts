export type ID = string;

export type ProductRelation =
  | string
  | {
      _id?: string;
      id?: string;
      name?: string;
      title?: string;
      price?: number | string;
    }
  | null
  | undefined;

export type NameableItem = {
  _id?: string;
  id?: string;
  name?: string;
  title?: string;
};

export type CategoryOption = NameableItem;

export type SubcategoryOption = NameableItem & {
  category?: ProductRelation;
  categoryId?: string;
};

export interface Product {
  _id?: ID;
  id?: ID;

  name?: string;
  description?: string;

  price?: number | string;
  quantity?: number | string;

  brand?: string;

  image?: string;
  thumbnail?: string;

  category?: ProductRelation;
  subcategory?: ProductRelation;

  categoryId?: string;
  subcategoryId?: string;

  categoryName?: string;
  subcategoryName?: string;

  createdAt?: string;
  updatedAt?: string;
}

export interface ProductFormState {
  name: string;
  image: string;
  categoryId: string;
  subcategoryId: string;
  description: string;
  price: string;
  brand: string;
  quantity: string;
}

export type ProductFormErrors = Partial<Record<keyof ProductFormState, string>>;

export interface ProductsTableProps {
  selectedCategoryId?: string | null;
  selectedSubcategoryId?: string | null;
  searchQuery?: string;
  onSelectCategory?: (categoryId: string | null) => void;
  onSelectSubcategory?: (subcategoryId: string | null) => void;
  onResetFilters?: () => void;
}

export interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (mode: "create" | "edit") => void | Promise<void>;
  product?: Product | null;
}

export interface DeleteProductModalProps {
  isOpen: boolean;
  title?: string;
  description?: string;
  isLoading?: boolean;
  handleClose: () => void;
  onConfirm: () => void | Promise<void>;
}

export interface FetchArgs {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  subcategory?: string;
  categoryId?: string;
  subcategoryId?: string;
}

export interface GetAllSubcategoriesParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  categoryId?: string;
}

export type EditableFields = {
  price: string;
  quantity: string;
};

export type EditedProductsState = Record<string, EditableFields>;

export type ChangedProduct = {
  productId: string;
  price: string;
  quantity: string;
};

export type OrderFilter = "pending" | "delivered";

export interface OrderUser {
  _id?: string;
  id?: string;
  firstname?: string;
  lastname?: string;
  username?: string;
  address?: string;
  phoneNumber?: string;
}

export interface OrderProduct {
  _id?: string;
  id?: string;
  count?: number;
  product?:
    | string
    | {
        _id?: string;
        id?: string;
        name?: string;
        price?: number;
      };
}

export interface Order {
  _id?: string;
  id?: string;

  user?: string | OrderUser;
  products?: OrderProduct[];

  totalPrice?: number;
  deliveryStatus?: boolean;
  deliveryDate?: string;

  createdAt?: string;
  updatedAt?: string;
}

export interface OrderDetailsModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onDeliver: (orderId: string) => void | Promise<void>;
  isSubmitting?: boolean;
}

export type CategoryRow = {
  id: string;
  name: string;
};

export type CategoryFormState = {
  name: string;
};

export type CategoryFormErrors = Partial<Record<keyof CategoryFormState, string>>;

export interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void | Promise<void>;
  category?: CategoryRow | null;
}

export interface DeleteCategoryModalProps {
  isOpen: boolean;
  handleClose: () => void;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  title?: string;
  description?: string;
}

export type SubcategoryRow = {
  id: string;
  name: string;
  categoryId: string;
};

export interface DeleteSubcategoryModalProps {
  isOpen: boolean;
  handleClose: () => void;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  title?: string;
  description?: string;
}

