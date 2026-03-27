import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart";

import { Input } from "@/components/UI/Input";

export default function Header(): React.JSX.Element {
  const totalItems = useCartStore((state) => state.totalItems());
  return (
    <header>
      <div className="h-7 w-full primary flex justify-center items-center">
        <p className="font-normal text-xs text-white text-center px-2">
          با عضویت در کاستومی، اولین سفارش خود را "رایگان" تحویل بگیرید
        </p>
      </div>

      <div className="mr-2 flex flex-col sm:flex-row items-center mt-3 justify-between gap-4 sm:gap-0 px-4 sm:px-0">
        <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <Link href="/" className="flex items-center gap-2">
            <div className="rounded-4xl w-10 h-10 sm:w-12 sm:h-12 bg-black flex items-center justify-center">
              <img src="/image/Vector.svg" alt="appLogo" />
            </div>

            <div className="mt-1 sm:mt-2">
              <img
                className="w-24 sm:max-w-20"
                src="/image/کاستومی.svg"
                alt="appName"
              />
              <sup className="text-[10px]">فروشگاه اینترنتی</sup>
            </div>
          </Link>
        </div>

        <div className="w-full max-w-md">
          <Input
            type="text"
            placeholder="جستجو"
            className="placeholder:text-red-800"
          />
        </div>

        <div className="flex justify-around items-center w-full sm:w-60 h-10 gap-2 sm:gap-4 mt-3 sm:mt-0">
          <Link
            href="/user-login"
            className="flex items-center justify-center w-full sm:w-28 h-full gap-1 hover:bg-gray-200 cursor-pointer rounded-lg px-2 sm:px-0"
          >
            <img src="/image/Login.svg" alt="login" />
            <p className="font-medium text-xs text-color whitespace-nowrap">
              ورود | ثبت نام
            </p>
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center gap-1 text-sm font-medium text-sky-600 hover:text-sky-700"
          >
            <span>سبد خرید</span>
            🛒
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      <hr className="mt-8" />
    </header>
  );
}
