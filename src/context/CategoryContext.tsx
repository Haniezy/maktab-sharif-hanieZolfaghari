"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  ReactNode,
} from "react";

import { categoryAPI, subcategoryAPI } from "@/service/admin";
import type { CategoryRow, SubcategoryRow } from "@/types/admin";

type CategoryState = {
  categories: CategoryRow[];
  loadingCategories: boolean;
  categoriesError?: string;

  subcategoriesByCategoryId: Record<string, SubcategoryRow[]>;
  subLoadingByCategoryId: Record<string, boolean>;
  subErrorByCategoryId: Record<string, string | undefined>;
};

type Action =
  | { type: "LOAD_CATEGORIES_REQUEST" }
  | { type: "LOAD_CATEGORIES_SUCCESS"; payload: CategoryRow[] }
  | { type: "LOAD_CATEGORIES_ERROR"; payload: string }
  | { type: "LOAD_SUBCATEGORIES_REQUEST"; payload: { categoryId: string } }
  | {
      type: "LOAD_SUBCATEGORIES_SUCCESS";
      payload: { categoryId: string; subcategories: SubcategoryRow[] };
    }
  | {
      type: "LOAD_SUBCATEGORIES_ERROR";
      payload: { categoryId: string; error: string };
    };

const initialState: CategoryState = {
  categories: [],
  loadingCategories: false,
  categoriesError: undefined,

  subcategoriesByCategoryId: {},
  subLoadingByCategoryId: {},
  subErrorByCategoryId: {},
};

function categoryReducer(state: CategoryState, action: Action): CategoryState {
  switch (action.type) {
    case "LOAD_CATEGORIES_REQUEST":
      return {
        ...state,
        loadingCategories: true,
        categoriesError: undefined,
      };

    case "LOAD_CATEGORIES_SUCCESS":
      return {
        ...state,
        loadingCategories: false,
        categories: action.payload,
      };

    case "LOAD_CATEGORIES_ERROR":
      return {
        ...state,
        loadingCategories: false,
        categoriesError: action.payload,
      };

    case "LOAD_SUBCATEGORIES_REQUEST": {
      const { categoryId } = action.payload;
      return {
        ...state,
        subLoadingByCategoryId: {
          ...state.subLoadingByCategoryId,
          [categoryId]: true,
        },
        subErrorByCategoryId: {
          ...state.subErrorByCategoryId,
          [categoryId]: undefined,
        },
      };
    }

    case "LOAD_SUBCATEGORIES_SUCCESS": {
      const { categoryId, subcategories } = action.payload;
      return {
        ...state,
        subcategoriesByCategoryId: {
          ...state.subcategoriesByCategoryId,
          [categoryId]: subcategories,
        },
        subLoadingByCategoryId: {
          ...state.subLoadingByCategoryId,
          [categoryId]: false,
        },
      };
    }

    case "LOAD_SUBCATEGORIES_ERROR": {
      const { categoryId, error } = action.payload;
      return {
        ...state,
        subLoadingByCategoryId: {
          ...state.subLoadingByCategoryId,
          [categoryId]: false,
        },
        subErrorByCategoryId: {
          ...state.subErrorByCategoryId,
          [categoryId]: error,
        },
      };
    }

    default:
      return state;
  }
}

const CategoryContext = createContext<{
  state: CategoryState;
  loadCategories: () => Promise<void>;
  loadSubcategoriesForCategory: (categoryId: string) => Promise<void>;
}>({
  state: initialState,
  loadCategories: async () => {},
  loadSubcategoriesForCategory: async () => {},
});

export const CategoryProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(categoryReducer, initialState);

  // ------------------
  // Load Categories
  // ------------------

  const loadCategories = async () => {
    dispatch({ type: "LOAD_CATEGORIES_REQUEST" });

    try {
      const res = await categoryAPI.getAll();

      const list =
        res?.data?.categories ??
        res?.data?.items ??
        res?.data ??
        res?.categories ??
        res?.items ??
        [];

        const formatted: CategoryRow[] = (Array.isArray(list) ? list : []).map(
          (c: any) => ({
            id: c._id ?? c.id,
            name: c.name,
          })
        );

      dispatch({
        type: "LOAD_CATEGORIES_SUCCESS",
        payload: formatted,
      });
    } catch (e) {
      dispatch({
        type: "LOAD_CATEGORIES_ERROR",
        payload: "خطا در دریافت کتگوری‌ها",
      });

      console.error(e);
    }
  };

  // ------------------
  // Load Subcategories
  // ------------------

  const loadSubcategoriesForCategory = async (categoryId: string) => {
    if (state.subcategoriesByCategoryId[categoryId]?.length) return;
    if (state.subLoadingByCategoryId[categoryId]) return;

    dispatch({
      type: "LOAD_SUBCATEGORIES_REQUEST",
      payload: { categoryId },
    });

    try {
      const payload = await subcategoryAPI.getAll({
        category: categoryId,
        page: 1,
        limit: 200,
      });

      const dataRoot = payload?.data ?? payload;

      const list =
        dataRoot?.subcategories ?? dataRoot?.data?.subcategories ?? [];

        const formatted: SubcategoryRow[] = (Array.isArray(list) ? list : []).map(
          (s: any) => ({
            id: s._id ?? s.id,
            name: s.name,
            categoryId:
              typeof s.category === "string"
                ? s.category
                : s.category?._id ?? s.category?.id ?? categoryId,
          })
        );

      dispatch({
        type: "LOAD_SUBCATEGORIES_SUCCESS",
        payload: {
          categoryId,
          subcategories: formatted,
        },
      });
    } catch (e) {
      dispatch({
        type: "LOAD_SUBCATEGORIES_ERROR",
        payload: {
          categoryId,
          error: "خطا در دریافت زیردسته‌ها",
        },
      });

      console.error(e);
    }
  };

  // ------------------
  // Initial Load
  // ------------------

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        state,
        loadCategories,
        loadSubcategoriesForCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => useContext(CategoryContext);
