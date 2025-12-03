import ShoppingPopup from "../../pages/ShoppingPopup/ShoppingPopup";
import { Link } from "react-router-dom";
export default function HeaderMain() {
    return (
      <div className="w-full max-w-[1320px] mx-auto  py-4 h-[93px] grid grid-cols-3 items-center ">
       <Link to="/"><img className="ml-4" src="./../../../public/images/Logo.png" alt="Logo"  /></Link>
       <div className="flex items-center w-[711px] h-[45px] max-w-md rounded overflow-hidden border border-gray-300">
      <div className="pl-3 text-gray-500">
      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.16667 16.3333C12.8486 16.3333 15.8333 13.3486 15.8333 9.66667C15.8333 5.98477 12.8486 3 9.16667 3C5.48477 3 2.5 5.98477 2.5 9.66667C2.5 13.3486 5.48477 16.3333 9.16667 16.3333Z" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.4999 18L13.8749 14.375" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
      <input
        type="text"
        placeholder="Search"
        className="flex-grow px-3 py-2 outline-none text-gray-500"
      />
      <button className="bg-green-500 text-white font-semibold px-4 py-3">
        Search
      </button>
    </div>
    <div className="flex items-center w-full">
    <Link to="/Wishlist"> <svg className="ms-50" width="30" height="26" viewBox="0 0 30 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.9995 24.5722C-11.6667 9.83334 6.99999 -6.16666 14.9995 3.95075C23 -6.16666 41.6666 9.83334 14.9995 24.5722Z" stroke="#1A1A1A" stroke-width="1.5"/>
</svg></Link>
<svg className="ms-6.5" width="1" height="25" viewBox="0 0 1 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<line x1="0.5" y1="0.5" x2="0.499999" y2="24.5" stroke="#CCCCCC"/>
</svg>
<ShoppingPopup trigger={
<svg className="ms-6.5" width="34" height="35" viewBox="0 0 34 35" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.3333 14.6667H7.08333L4.25 30.25H29.75L26.9167 14.6667H22.6667M11.3333 14.6667V10.4167C11.3333 7.28705 13.8704 4.75 17 4.75V4.75C20.1296 4.75 22.6667 7.28705 22.6667 10.4167V14.6667M11.3333 14.6667H22.6667M11.3333 14.6667V18.9167M22.6667 14.6667V18.9167" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
}/>
<div class="relative w-10 h-10">
  <span class="absolute top-1 right-8 bg-green-700 text-white text-xs font-bold px-2 py-0.5 rounded-full">
    2
  </span>
</div>

<Link to="/shopping-cart">
<div className="flex flex-col -ms-5">
<span className="text-gray-700  ms-1 text-[12px]">Shopping cart:</span>
<span className="text-gray-900 ms-1 font-bold text-[15px]">$57.00</span>
</div>
</Link>
     </div>  
      </div>
    );
  }