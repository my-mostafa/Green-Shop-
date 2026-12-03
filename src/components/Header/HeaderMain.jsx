import ShoppingPopup from "../../pages/ShoppingPopup/ShoppingPopup";
import { useSelector } from "react-redux";
import { useRef, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function HeaderMain() {
  const countcard = useSelector(state => state.cart.items);

  const getPriceNumber = (price) => {
    if (typeof price === 'number') return price;
    if (typeof price === 'string') return parseFloat(price.replace(/[^0-9.]/g, '')) || 0;
    return 0;
  };

  const totalPrice = countcard.reduce((sum, item) => {
    const price = getPriceNumber(item.price);
    return sum + price * item.quantity;
  }, 0);

  const formattedTotal = `$${totalPrice.toFixed(2)}`;

  const prevCountRef = useRef(countcard.length);
  const [openTrigger, setOpenTrigger] = useState(0);

  useEffect(() => {
    if (countcard.length > prevCountRef.current) {
      setOpenTrigger(prev => prev + 1);
    }
    prevCountRef.current = countcard.length;
  }, [countcard.length]);

  const wishlistItems = useSelector(state => state.wishlist.items);
  const wishlistCount = wishlistItems.length;

  // منطق جستجو
  const navigate = useNavigate();
  const searchInputRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchInputRef.current?.value.trim();
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="w-full max-w-[1320px] mx-auto py-4 h-[93px] flex items-center justify-between px-4 gap-4">
      {/* لوگو: فقط در اندازه‌های بزرگ (lg به بالا) نمایش داده می‌شود */}
      <Link to="/" className="hidden lg:block ml-4">
        <img src="./../../../public/images/Logo.png" alt="Logo" />
      </Link>

      {/* نوار جستجو: فرم با قابلیت ارسال */}
      <form onSubmit={handleSearch} className="flex items-center w-full max-w-[711px] h-10 md:h-[45px] rounded overflow-hidden border border-gray-300">
        {/* آیکون ذره‌بین (در عرض‌های کوچک به‌عنوان دکمه جستجو عمل می‌کند) */}
        <div
          className="pl-3 text-gray-500 flex-shrink-0 cursor-pointer"
          onClick={handleSearch}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(e); }}
        >
          <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.16667 16.3333C12.8486 16.3333 15.8333 13.3486 15.8333 9.66667C15.8333 5.98477 12.8486 3 9.16667 3C5.48477 3 2.5 5.98477 2.5 9.66667C2.5 13.3486 5.48477 16.3333 9.16667 16.3333Z" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17.4999 18L13.8749 14.375" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search"
          className="flex-grow min-w-0 px-3 py-2 outline-none text-gray-500 text-sm md:text-base"
        />
        {/* دکمه سبز: متناسب با ارتفاع سرچ بار و فقط در عرض‌های بالاتر از ۵۱۸ پیکسل نمایش داده می‌شود */}
        <button
          type="submit"
          className="bg-green-500 text-white font-semibold px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-3 text-xs sm:text-sm md:text-base flex-shrink-0 h-full max-[518px]:hidden"
        >
          Search
        </button>
      </form>

        
      {/* بخش سبد خرید و علاقه‌مندی: در عرض‌های کمتر از ۵۱۸ پیکسل مخفی می‌شود */}
      <div className="flex items-center space-x-3 md:space-x-4 rtl:space-x-reverse flex-shrink-0 max-[768px]:hidden">
        {/* علاقه‌مندی */}
        <div className="relative">
          <Link to="/Wishlist">
            <svg 
              className="w-6 h-5 md:w-[30px] md:h-[26px]"
              viewBox="0 0 30 26" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M14.9995 24.5722C-11.6667 9.83334 6.99999 -6.16666 14.9995 3.95075C23 -6.16666 41.6666 9.83334 14.9995 24.5722Z" stroke="#1A1A1A" strokeWidth="1.5"/>
            </svg>
          </Link>
          {
          // wishlistCount > 0 &&
          //بعدا میتونی از کامنت در بیاری برای ظاهر متفاوت و زیبا
           (
            <span className="absolute -top-2.5 -right-1 bg-red-500 text-white text-[10px] md:text-xs font-bold px-1 md:px-1.5 py-0.5 rounded-full">
              {wishlistCount}
            </span>
          )}
        </div>
        {/* خط جداکننده: فقط از md به بالا */}
        <svg className="hidden md:block" width="1" height="25" viewBox="0 0 1 25" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="0.5" y1="0.5" x2="0.499999" y2="24.5" stroke="#CCCCCC"/>
        </svg>

        {/* سبد خرید */}
        <div className="relative">
          <ShoppingPopup openTrigger={openTrigger} trigger={
            <svg 
              className="w-7 h-7 md:w-[34px] md:h-[35px] cursor-pointer"
              viewBox="0 0 34 35" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M11.3333 14.6667H7.08333L4.25 30.25H29.75L26.9167 14.6667H22.6667M11.3333 14.6667V10.4167C11.3333 7.28705 13.8704 4.75 17 4.75V4.75C20.1296 4.75 22.6667 7.28705 22.6667 10.4167V14.6667M11.3333 14.6667H22.6667M11.3333 14.6667V18.9167M22.6667 14.6667V18.9167" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }/>
          <span className="absolute -top-1 -right-1 bg-green-700 text-white text-[10px] md:text-xs font-bold px-1.5 md:px-2 py-0.5 rounded-full">
            {countcard.length}
          </span>
        </div>

        {/* متن سبد خرید: فقط از md به بالا */}
        <Link to="/shopping-cart" className="hidden md:flex flex-col">
          <span className="text-gray-700 text-[10px] md:text-[12px]">Shopping cart:</span>
          <span className="text-gray-900 font-bold text-[13px] md:text-[15px]">{formattedTotal}</span>
        </Link>
      </div>
    </div>
  );
}