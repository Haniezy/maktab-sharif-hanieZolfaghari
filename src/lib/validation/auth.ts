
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
