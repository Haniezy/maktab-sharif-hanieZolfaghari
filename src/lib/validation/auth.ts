
import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .regex(
        /^[a-zA-Z0-9._-]+$/,
        "فقط از حروف لاتین، عدد، نقطه، آندرلاین یا دش استفاده کن"
      )
    .min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد")
    .max(12, "نام کاربری حداکثر 12 کاراکتر است")
    ,
  password: z
    .string()
    .min(6, "کلمه عبور باید حداقل ۶ کاراکتر باشد")
    .max(12, "کلمه عبور حداکثر 12 کاراکتر است"),
});

export type LoginInput = z.infer<typeof loginSchema>;


export const registerSchema = z.object({
  firstname: z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ کاراکتر باشد")
    .max(20, "نام حداکثر ۲۰ کاراکتر است"),

  lastname: z
    .string()
    .trim()
    .min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(30, "نام خانوادگی حداکثر ۳۰ کاراکتر است"),

  username: z
    .string()
    .trim()
    .regex(
      /^[a-zA-Z0-9._-]+$/,
      "فقط از حروف لاتین، عدد، نقطه، آندرلاین یا دش استفاده کن"
    )
    .min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد")
    .max(12, "نام کاربری حداکثر ۱۲ کاراکتر است"),

  password: z
    .string()
    .min(6, "کلمه عبور باید حداقل ۶ کاراکتر باشد")
    .max(12, "کلمه عبور حداکثر ۱۲ کاراکتر است"),

    phoneNumber: z
    .string()
    .trim()
    .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست (مثال: 09123456789)"),

  address: z
    .string()
    .trim()
    .min(5, "آدرس باید حداقل ۵ کاراکتر باشد")
    .max(100, "آدرس حداکثر ۱۰۰ کاراکتر است"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
