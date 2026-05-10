import { Facebook, Instagram, Twitter } from "../utils"
import Scroll from '../design/Scroll'

const Footer = () => {
  return (
    <div className="w-full bg-black min-h-[250px]">
        <span className="flex flex-1 justify-center">
            <Scroll />
        </span>
        <div className="flex flex-1 justify-center">
            <ul className="flex flex-row gap-[40px] mt-[90px]">
                <li className="flex items-center gap-2 text-white hover:cursor-pointer"><span><img src={Facebook} alt="fb" className="w-11 border rounded-full hover:bg-slate-300 transition-all"/></span><span className="font-bold">FACEBOOK</span></li>
                <li className="flex items-center gap-2 text-white hover:cursor-pointer"><span><img src={Twitter} alt="twt" className="w-11 rounded-full hover:bg-slate-300 transition-all"/></span><span className="font-bold">TWITTER</span></li>
                <li className="flex items-center gap-2 text-white hover:cursor-pointer"><span><img src={Instagram} alt="ig" className="w-11 rounded-full hover:bg-slate-300 transition-all"/></span><span className="font-bold">INSTAGRAM</span></li>
            </ul>
        </div>
        <p className="text-[14px] text-gray-400 flex flex-1 justify-center mt-5 opacity-[0.7] gap-1">
            Copyright © 2025 <a href="#" className="hover:underline hover:text-[#fff] transition-all">HairStyle Bytom</a>
        </p>
    </div>
  )
}

export default Footer