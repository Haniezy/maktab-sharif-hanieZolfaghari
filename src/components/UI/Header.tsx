import { Input } from "@/components/UI/Input";
import React from "react";
import Image from "next/image";


export default function Header(): React.JSX.Element {
  return (
    <div>
      <div className="h-7 w-full primary flex justify-center items-center">
        <p className="font-normal text-xs text-white">
          با عضویت در کاستومی، اولین سفارش خود را ” رایگان” تحویل بگیرید{" "}
        </p>
      </div>

      <div className=" mr-2 flex flex-col sm:flex-row items-center mt-3 justify-between gap-4 sm:gap-0 px-4 sm:px-0">
       
        <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <button><div className="rounded-4xl  w-10 h-10 sm:w-12 sm:h-12 bg-black flex items-center justify-center">
            <img  src="./image/Vector.svg" alt="appLogo" />
          </div></button>
          <div className="mt-1 sm:mt-2">
            <img className="w-24 sm:max-w-20" src="./image/کاستومی.svg" alt="appName" />
            <sup className="text-[10px]">فروشگاه اینترنتی</sup>
          </div>
        </div>

      
        <div className="w-full max-w-md">
          <Input
            type="text"
            placeholder="جستجو"
            className="placeholder:text-red-800"
          />
        </div>

      
        <div className="flex justify-around items-center w-full sm:w-60 h-10 gap-2 sm:gap-4 mt-3 sm:mt-0">
          <button className="flex items-center justify-center w-full sm:w-28 h-full gap-1 hover:bg-gray-200 cursor-pointer rounded-lg px-2 sm:px-0">
           
            <a href="/admin-login" className="font-medium text-xs whitespace-nowrap text-red-800">مدیریت</a>
          </button>
          <button className="flex items-center justify-center w-full sm:w-28 h-full gap-1 hover:bg-gray-200 cursor-pointer rounded-lg px-2 sm:px-0">
            <Image src="./image/shopping-cart.svg" alt="login"  width={18}
                    height={18}/>
            <p className="font-medium text-xs text-color whitespace-nowrap">سبد خرید</p>
          </button>
        </div>
      </div>

      <hr className="mt-8" />
    </div>
  );
}
