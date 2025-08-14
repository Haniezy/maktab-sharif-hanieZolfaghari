import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Header(): React.JSX.Element {
    return (
        <div className="w-full h-14 bg-gray-100 flex items-center justify-between px-14">
            <div className="flex items-center gap-2">
                <p className="font-bold text-lg text-gray-700">پنل مدیریت فروشگاه</p>
            
           <div className="flex">
           <Link href={"/dashboard"} className="flex justify-center items-center gap-1 h-10 w-28 rounded-xl hover:bg-red-100 cursor-pointer">
                <Image
                    src="/image/icons8-dashboard-layout-24.png"
                    alt="Dashboard Icon"
                    width={18}
                    height={18}
                />
                <p className="text-xs font-medium text-gray-700">داشبورد</p>
            </Link>

            <Link  href={"/products"} className="flex justify-center items-center gap-1 h-10 w-28 rounded-xl hover:bg-red-100 cursor-pointer">
                <Image
                    src="/image/icons8-layout-24.png"
                    alt="Dashboard Icon"
                    width={18}
                    height={18}
                />
                <p className="text-xs font-medium text-gray-700">محصولات</p>
            </Link>

            <Link  href={"/orders"} className="flex justify-center items-center gap-1 h-10 w-28 rounded-xl hover:bg-red-100 cursor-pointer">
                <Image
                    src="/image/icons8-fast-cart-24.png"
                    alt="prodacts Icon"
                    width={18}
                    height={18}
                />
                <p className="text-xs font-medium text-gray-700">سفارشات</p>
            </Link>
            <Link href={"/stock"} className="flex justify-center items-center gap-1 h-10 w-28 rounded-xl hover:bg-red-100 cursor-pointer">
                <Image
                    src="/image/icons8-price-tag-usd-24.png"
                    alt="Dashboard Icon"
                    width={18}
                    height={18}
                />
                <p className="text-xs font-medium text-gray-700">قیمت و موجودی</p>
            </Link>
           </div>
           </div>


           <a href="/home" className="text-sm text-red-800 underline">بازگشت به سایت</a>
        </div>
    );
}
