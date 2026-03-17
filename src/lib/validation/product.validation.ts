import type { ProductFormState, ProductFormErrors } from "@/types/admin"

// فقط چک می‌کند فیلدهای ضروری پر شده باشند
export const getRequiredErrors = (form: ProductFormState): ProductFormErrors => {
  const e: ProductFormErrors = {}

  if (!form.name.trim()) e.name = "الزامی است"
  if (!form.categoryId) e.categoryId = "الزامی است"
  if (!form.subcategoryId) e.subcategoryId = "الزامی است"
  if (!form.price.trim()) e.price = "الزامی است"
  if (!form.quantity.trim()) e.quantity = "الزامی است"
  if (!form.brand.trim()) e.brand = "الزامی است"
  if (!form.description.trim()) e.description = "الزامی است"

  return e
}

// قوانین اعتبارسنجی
export const validateProductForm = (form: ProductFormState): ProductFormErrors => {
  const e: ProductFormErrors = {}

  if (form.name.trim() && form.name.trim().length < 2) {
    e.name = "نام باید حداقل ۲ کاراکتر باشد"
  }

  if (form.price.trim()) {
    const priceNum = Number(form.price)
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      e.price = "قیمت معتبر نیست"
    }
  }

  if (form.quantity.trim()) {
    const quantityNum = Number(form.quantity)
    if (Number.isNaN(quantityNum) || quantityNum < 0) {
      e.quantity = "موجودی معتبر نیست"
    }
  }

  if (form.brand.trim() && form.brand.trim().length < 2) {
    e.brand = "برند باید حداقل ۲ کاراکتر باشد"
  }

  return e
}