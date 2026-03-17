import Image from "next/image"
import Link from "next/link"
import React from "react"

export default function Header() {
  return (
    <header className="w-full bg-gray-400 px-4 md:px-14 py-3 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 transition-all duration-300 ease-in-out">
      <div className="flex items-center gap-2">
        <p className="font-bold text-lg text-gray-700 transition-colors duration-200 ease-in-out">پنل مدیریت فروشگاه</p>
      </div>

      <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4 mt-2 md:mt-0">
        <Link
          href={"/dashboard"}
          className="flex justify-center items-center gap-1 h-10 px-3 rounded-xl hover:bg-red-100 cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-md group"
        >
          <Image
            src="/image/icons8-dashboard-layout-24.png"
            alt="Dashboard Icon"
            width={18}
            height={18}
            className="transition-transform duration-200 ease-in-out group-hover:scale-110"
          />
          <p className="text-xs font-medium text-gray-900 transition-colors duration-200 ease-in-out group-hover:text-red-700">
            داشبورد
          </p>
        </Link>

        <Link
          href={"/products"}
          className="flex justify-center items-center gap-1 h-10 px-3 rounded-xl hover:bg-red-100 cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-md group"
        >
          <Image
            src="/image/icons8-layout-24.png"
            alt="Products Icon"
            width={18}
            height={18}
            className="transition-transform duration-200 ease-in-out group-hover:scale-110"
          />
          <p className="text-xs font-medium text-gray-900 transition-colors duration-200 ease-in-out group-hover:text-red-700">
            محصولات
          </p>
        </Link>

        <Link
          href={"/orders"}
          className="flex justify-center items-center gap-1 h-10 px-3 rounded-xl hover:bg-red-100 cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-md group"
        >
          <Image
            src="/image/icons8-fast-cart-24.png"
            alt="Orders Icon"
            width={18}
            height={18}
            className="transition-transform duration-200 ease-in-out group-hover:scale-110"
          />
          <p className="text-xs font-medium text-gray-900 transition-colors duration-200 ease-in-out group-hover:text-red-700">
            سفارشات
          </p>
        </Link>

        <Link
          href={"/stock"}
          className="flex justify-center items-center gap-1 h-10 px-3 rounded-xl hover:bg-red-100 cursor-pointer transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-md group"
        >
          <Image
            src="/image/icons8-price-tag-usd-24.png"
            alt="Stock Icon"
            width={18}
            height={18}
            className="transition-transform duration-200 ease-in-out group-hover:scale-110"
          />
          <p className="text-xs font-medium text-gray-900 transition-colors duration-200 ease-in-out group-hover:text-red-700">
            قیمت و موجودی
          </p>
        </Link>
      </div>

      <a
        href="/home"
        className="text-sm text-red-800 underline mt-2 md:mt-0 transition-all duration-200 ease-in-out hover:text-red-600 hover:scale-105"
      >
        بازگشت به سایت
      </a>
    </header>
  )
}
