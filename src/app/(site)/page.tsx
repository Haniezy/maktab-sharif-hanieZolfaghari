import CategoriesSection from "@/components/site/home/categoriesSection";
import ProductsSection from "@/components/site/home/productsSection";


export default function SiteHomePage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-2xl bg-gray-100 p-8 text-right">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            فروشگاه کاستومی
          </h1>
          <p className="mb-6 text-gray-600">
            بهترین محصولات را با کیفیت عالی و قیمت مناسب پیدا کن.
          </p>

          <button className="rounded-xl bg-black px-6 py-3 text-white">
            مشاهده محصولات
          </button>
        </div>
      </section>

      <CategoriesSection />

      <ProductsSection />

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-2xl bg-gray-50 p-8 text-right">
          <h2 className="mb-4 text-xl font-bold">چرا کاستومی؟</h2>
          <p className="text-gray-600">
            تجربه خریدی سریع، ساده و لذت‌بخش با بهترین محصولات.
          </p>
        </div>
      </section>
    </div>
  );
}