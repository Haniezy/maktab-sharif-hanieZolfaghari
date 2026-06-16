"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/UI/Button";
import { Input } from "@/components/UI/Input";

import { categoryAPI, subcategoryAPI } from "@/service/admin";
import { useCategory } from "@/context/CategoryContext";

export default function CategoriesPage() {
  const { state, loadCategories } = useCategory();

  const categories = state.categories;

  const [loading, setLoading] = useState(false);

  const [newCategoryName, setNewCategoryName] = useState("");
  const [newSubcategoryName, setNewSubcategoryName] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");

  const [subcategories, setSubcategories] = useState<any[]>([]);

  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingItemType, setEditingItemType] = useState<
    "category" | "subcategory" | null
  >(null);
  const [editedName, setEditedName] = useState("");

  useEffect(() => {
    loadSubcategories();
  }, [categories]);

  const loadSubcategories = async () => {
    try {
      const res = await subcategoryAPI.getAll();

      const list = Array.isArray(res?.data?.subcategories)
        ? res.data.subcategories
        : [];

      setSubcategories(list);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;

    try {
      setLoading(true);

      await categoryAPI.create({ name: newCategoryName });

      setNewCategoryName("");

      await loadCategories();
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubcategory = async () => {
    if (!newSubcategoryName.trim() || !selectedCategoryId) return;

    try {
      setLoading(true);

      await subcategoryAPI.create({
        name: newSubcategoryName,
        category: selectedCategoryId,
      });

      setNewSubcategoryName("");
      setSelectedCategoryId("");

      await loadSubcategories();
      await loadCategories();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, type: "category" | "subcategory") => {
    if (!confirm("حذف شود؟")) return;

    try {
      setLoading(true);

      if (type === "category") {
        await categoryAPI.delete(id);
        await loadCategories();
      } else {
        await subcategoryAPI.delete(id);
        await loadSubcategories();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">مدیریت کتگوری‌ها</h1>

      <div className="flex gap-4">
        <Input
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          placeholder="نام کتگوری"
        />

        <Button onClick={handleAddCategory}>افزودن </Button>
      </div>

      <div className="space-y-4">
        {categories.map((cat) => {
          const catSubs = subcategories.filter((s) => s.category === cat.id);

          return (
            <div key={cat.id} className="border rounded p-4">
              <div className="flex justify-between">
                <h3>{cat.name}</h3>

                <Button onClick={() => handleDelete(cat.id, "category")}>
                  حذف{" "}
                </Button>
              </div>

              <div className="mt-2 space-y-1">
                {catSubs.map((sub) => (
                  <div key={sub._id} className="flex justify-between text-sm">
                    <span>{sub.name}</span>

                    <Button
                      onClick={() => handleDelete(sub._id, "subcategory")}
                    >
                      حذف{" "}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
