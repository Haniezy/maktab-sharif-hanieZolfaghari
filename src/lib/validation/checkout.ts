import { z } from "zod";

export const checkoutSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ کاراکتر باشد")
    .max(20, "نام حداکثر ۲۰ کاراکتر است"),

  lastName: z
    .string()
    .trim()
    .min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(30, "نام خانوادگی حداکثر ۳۰ کاراکتر است"),

  address: z
    .string()
    .trim()
    .min(10, "آدرس باید حداقل ۱۰ کاراکتر باشد")
    .max(200, "آدرس حداکثر ۲۰۰ کاراکتر است"),

  phoneNumber: z
    .string()
    .trim()
    .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),

  deliveryDate: z
    .string()
    .trim()
    .min(1, "تاریخ تحویل را انتخاب کنید"),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;