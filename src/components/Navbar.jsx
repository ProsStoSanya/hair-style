import { useState } from 'react'
import { useLocation } from "react-router-dom"
import { disablePageScroll, enablePageScroll } from "scroll-lock";

import { navLists } from '../constants'
import { Menu } from '../utils'
import { HamburgerMenu } from '../design/Header'

const Navbar = () => {
  const [openNavigation, setOpenNavigation] = useState(false);
  const location = useLocation();

  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll();
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };

    const handleClick = () => {
    if (!openNavigation) return;

    enablePageScroll();
    setOpenNavigation(false);
  };


  return (
    <header className="bg-[#202020] lg:w-[60%] sm:w-full mt-3 h-[65px] mx-auto">
      <div className='flex flex-1 justify-center py-3 gap-11 max-sm:py-1'>
        <p className='px-5 text-gray-300 text-[22px] cursor-pointer hover:text-white transition-all max-sm:text-[35px]'>Start</p>
        {navLists.map((nav) => (
          <a 
          key={nav.it} 
          href={nav.url} 
          className={`px-5 text-gray-300 text-[22px] cursor-pointer hover:text-white transition-all max-md:hidden max-sm:hidden ${nav.url === location.hash ? "lg:text-white" : "lg:text-gray-300"}`}
          >
          {nav}
          </a>
        ))}
      </div>
      <div className='flex flex-1 justify-end'>   
        <button onClick={toggleNavigation} className="md:hidden lg:hidden">
          <img src={ Menu } alt="menu" className='flex relative w-[65px] bottom-[56px] max-sm:visible md:hidden lg:hidden cursor-pointer' openNavigation={openNavigation} />
        </button>
      </div>
    </header>
  )
}

export default  Navbar 