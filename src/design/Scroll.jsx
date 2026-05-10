// import React, { useEffect, useState } from "react";
import '../index.css'

const Scroll = () => {
 
  // Функція прокрутки вгору
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
          <button
            onClick={scrollToTop}
            className={`
            z-11 
            opacity-[0.7] 
            transition-all 
            absolute 
            pt-[10px] 
            pb-[10px] 
            pl-[15px] 
            pr-[15px] 
            font-[18px] 
            bg-[#333] 
            text-[#fff] 
            border-none 
            cursor-pointer 
            rounded-[8px]
            hover:opacity-[1]
            hover:bg-[#fff]
            hover:pt-[15px]
            hover:pb-[15px]
            hover:pl-[20px]
            hover:pr-[20px]
            `}
          >
            🔝
          </button>
    </>
  );
};

export default Scroll;