import { CategoryOption, SubcategoryOption } from "@/types/admin";
import Link from "next/link";

type Props = {
  categories: CategoryOption[];
  subcategories: SubcategoryOption[];
  categoryId: string;
  selectedSubcategoryId: string | null;
  onSelectSub: (id: string | null) => void;
};

export default function CategorySidebar({
  categories,
  subcategories,
  categoryId,
  onSelectSub,
}: Props) {
  return (
    <aside className="app-card h-fit p-5">
      <div className="mb-6 text-right">
        <h2 className="text-lg font-bold">دسته‌بندی‌ها</h2>
      </div>

      <div className="space-y-6 text-right">
        <div className="space-y-2">
          {categories.map((c) => {
            const id = c._id ?? c.id;
            const isActive = id === categoryId;

            return (
              <Link
                key={id}
                href={`/categories/${id}`}
                className={`block rounded-2xl px-4 py-3 ${
                  isActive ? "bg-primary text-white" : "hover:bg-secondary"
                }`}
              >
                {c.name}
              </Link>
            );
          })}
        </div>

        <div className="border-t pt-4 space-y-2">
          <button onClick={() => onSelectSub(null)}>همه محصولات</button>

          {subcategories.map((s) => {
            const id = s._id ?? s.id ?? "";
            const name = s.name ?? s.title ?? "بدون نام";

            return (
              <button
                key={id || name}
                type="button"
                onClick={() => onSelectSub(id || null)}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
