import Link from "next/link";

import CategoriesSection from "@/components/site/home/categoriesSection";
import ProductsSection from "@/components/site/home/productsSection";

export default function SiteHomePage() {
  return (
    <div className="page-shell">
      <section className="section-shell pt-6">
        <div className="app-card overflow-hidden">
          <div className="grid gap-8 px-6 py-8 md:grid-cols-2 md:px-10 md:py-12">
            <div className="order-2 flex flex-col justify-center text-right md:order-1">
              <p className="mb-3 text-sm font-medium text-primary">
                خرید هوشمند، ساده و مطمئن
              </p>

              <h1 className="mb-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                فروشگاه کاستومی،
                <br />
                تجربه‌ای مدرن از خرید آنلاین
              </h1>

              <p className="section-subtitle mb-8 max-w-xl">
                دسته‌بندی‌های متنوع، محصولات باکیفیت و تجربه خریدی سریع و راحت
                برای خانه، زیبایی و تکنولوژی.
              </p>

              <div className="flex flex-wrap justify-end gap-3">
                <Link href="/shop/products" className="app-button-primary">
                  مشاهده همه محصولات
                </Link>

                <a href="#categories" className="app-button-secondary">
                  مشاهده دسته‌بندی‌ها
                </a>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative h-full min-h-[280px] rounded-[28px] border border-border bg-[linear-gradient(135deg,#e7f4ea_0%,#f8faf8_55%,#ffffff_100%)] p-6">
                <div className="grid h-full grid-cols-2 gap-4">
                  <div className="soft-card flex items-center justify-center p-4">
                    <span className="text-sm font-medium text-muted-foreground">
                      کیفیت بالا
                    </span>
                  </div>

                  <div className="soft-card flex items-center justify-center p-4">
                    <span className="text-sm font-medium text-muted-foreground">
                      ارسال سریع
                    </span>
                  </div>

                  <div className="soft-card col-span-2 flex items-center justify-between p-5">
                    <div className="text-right">
                      <p className="mb-2 text-lg font-bold text-foreground">
                        انتخاب‌های متنوع
                      </p>
                      <p className="text-sm text-muted-foreground">
                        از محصولات روزمره تا کالاهای خاص برای خانه و سبک زندگی
                      </p>
                    </div>

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                      🛍️
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="categories">
        <CategoriesSection />
      </div>

      <ProductsSection />

      <section className="section-shell pt-2">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="soft-card p-6 text-right">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-xl">
              ⚡
            </div>
            <h2 className="mb-2 text-lg font-bold text-foreground">
              ارسال سریع
            </h2>
            <p className="section-subtitle">
              ثبت سفارش ساده و تحویل سریع برای تجربه‌ای بهتر از خرید آنلاین.
            </p>
          </div>

          <div className="soft-card p-6 text-right">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-xl">
              ✅
            </div>
            <h2 className="mb-2 text-lg font-bold text-foreground">
              محصولات باکیفیت
            </h2>
            <p className="section-subtitle">
              انتخاب محصولاتی کاربردی و متنوع با نمایش واضح قیمت و جزئیات.
            </p>
          </div>

          <div className="soft-card p-6 text-right">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-xl">
              💚
            </div>
            <h2 className="mb-2 text-lg font-bold text-foreground">
              تجربه خرید بهتر
            </h2>
            <p className="section-subtitle">
              طراحی ساده، مدرن و قابل فهم برای جستجو، انتخاب و خرید سریع‌تر.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}