import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../../redux/wishlistSlice";
import { Link } from "react-router-dom";
import { toggleCart } from "../../redux/cartSlice";

import Titles from "../Titles/Titles";
import StarIcon from "../StarIcon/StarIcon";
import "./HotDeals.css";
import { useEffect, useState } from "react";

const HotDeals = () => {
  const products = [
    { id: 27, src: '../../../public/images/ProductImage13.png', name: 'Red Chili', price: '$20.00', hid: 'hidden' },
    { id: 28, src: '../../../public/images/ProductImage12.png', name: 'Surjapur Mango', price: '$20.00', hid: 'hidden' },
    { id: 29, src: '../../../public/images/ProductImage11.png', name: 'Red Tomatos', price: '$20.00', hid: 'hidden' },
    { id: 30, src: '../../../public/images/ProductImage2.png', name: 'Fresh Indian Malta', price: '$20.00', hid: 'hidden' },
    { id: 31, src: '../../../public/images/ProductImage3.png', name: 'Chinese cabbage', price: '$12.00', hid: 'hidden' },
    { id: 32, src: '../../../public/images/ProductImage4.png', name: 'Green Lettuce', price: '$9.00', hid: 'hidden' },
    { id: 33, src: '../../../public/images/ProductImage5.png', name: 'Eggplant', price: '$34.00', hid: 'hidden' },
    { id: 34, src: '../../../public/images/ProductImage6.png', name: 'Big Potatoes', price: '$20.00', hid: 'hidden' },
    { id: 35, src: '../../../public/images/ProductImage7.png', name: 'Corn', price: '$20.00', hid: 'hidden' },
    { id: 36, src: '../../../public/images/ProductImage8.png', name: 'Fresh Cauliflower', price: '$12.00', hid: 'hidden' },
    { id: 37, src: '../../../public/images/ProductImage10.png', name: 'Green Chili', price: '$34.00', hid: 'hidden' },
  ];

  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.wishlist.items);
  const cart = useSelector(state => state.cart.items);

  const [timeLeft, setTimeLeft] = useState({
    days: 1,
    hours: 23,
    minutes: 34,
    seconds: 57,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const { days, hours, minutes, seconds } = prev;
        if (seconds > 0) return { ...prev, seconds: seconds - 1 };
        if (minutes > 0) return { ...prev, minutes: minutes - 1, seconds: 59 };
        if (hours > 0) return { ...prev, hours: hours - 1, minutes: 59, seconds: 59 };
        if (days > 0) return { ...prev, days: days - 1, hours: 23, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="HotDealsup">
      <Titles prop="Hot Deals" />

      <div className="w-full max-w-[1320px] mx-auto grid grid-cols-5 hotdeals-grid">
        {/* کارت بزرگ فقط در دسکتاپ بالای ۱۳۴۰ پیکسل نمایش داده می‌شود */}
        <div className="productupcardb bigcard-desktop col-span-2 row-span-2">
          <div className="productcardb relative w-[528px] h-[654px] border bg-white border-gray-100">
            <div className="absolute flex p-[24px] gap-2">
              <img src="../../../public/images/Tag.png" alt="Tag" />
              <img src="../../../public/images/Tag2.png" alt="Tag2" />
            </div>
            <img className="productimageb" src="../../../public/images/Imageb.png" alt="Imageb" />

            <div className="flex gap-2 absolute -mt-16 ms-5.5">
              <div className="customiconb">
                <Link to={`/product-details/38`}>
                  <svg width="47" height="46" viewBox="0 0 47 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="23.5" cy="23" r="23" fill="#F2F2F2" />
                    <path d="M23.5 16.541C17.25 16.541 14.75 23.0001 14.75 23.0001C14.75 23.0001 17.25 29.4577 23.5 29.4577C29.75 29.4577 32.25 23.0001 32.25 23.0001C32.25 23.0001 29.75 16.541 23.5 16.541V16.541Z" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M23.5 26.125C24.3288 26.125 25.1237 25.7958 25.7097 25.2097C26.2958 24.6237 26.625 23.8288 26.625 23C26.625 22.1712 26.2958 21.3763 25.7097 20.7903C25.1237 20.2042 24.3288 19.875 23.5 19.875C22.6712 19.875 21.8763 20.2042 21.2903 20.7903C20.7042 21.3763 20.375 22.1712 20.375 23C20.375 23.8288 20.7042 24.6237 21.2903 25.2097C21.8763 25.7958 22.6712 26.125 23.5 26.125V26.125Z" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <div className="customiconb">
                <button
                  onClick={() => dispatch(toggleCart({ id: 38, src: '../../../public/images/Imageb.png', name: 'Green apple', price: '$14.99' }))}
                  className={`cursor-pointer w-[371px] font-poppins font-semibold h-[45px] rounded-full ${cart.some(item => item.id === 38) ? 'bg-[#00B207] text-white' : 'bg-gray-100 text-gray-900'}`}
                >
                  <span className="font-poppins font-semibold text-[14px]">
                    Add to Cart
                    <svg className="inline ms-1" width="15" height="15" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5.66667 6.83333H3.16667L1.5 16H16.5L14.8333 6.83333H12.3333M5.66667 6.83333V4.33333C5.66667 2.49239 7.15905 1 9 1V1C10.8409 1 12.3333 2.49238 12.3333 4.33333V6.83333M5.66667 6.83333H12.3333M5.66667 6.83333V9.33333M12.3333 6.83333V9.33333"
                        stroke={cart.some(item => item.id === 38) ? "#FFFFFF" : "#1A1A1A"} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>
              <div className="customiconb">
                <svg
                  onClick={() => dispatch(toggleWishlist({ id: 38, src: '../../../public/images/Imageb.png', name: 'Green apple', price: '$14.99' }))}
                  style={{ cursor: "pointer" }}
                  width="47" height="46" viewBox="0 0 47 46" fill="none" xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="23.5" cy="23" r="23" fill={wishlist.some(product => product.id === 38) ? "#00B207" : "#F2F2F2"} />
                  <path d="M23.4997 30.5451C6.83334 21.3333 18.5 11.3333 23.4997 17.6567C28.5 11.3333 40.1666 21.3333 23.4997 30.5451Z" stroke={wishlist.some(product => product.id === 38) ? "#FFFFFF" : "#1A1A1A"} strokeWidth="1.5" />
                </svg>
              </div>
            </div>

            <div className="flex items-center justify-center flex-col gap-2.5 pb-[12px] px-[12px]">
              <div className="flex items-center justify-center mt-2 flex-col">
                <span className="productnameb text-gray-700 font-poppins font-Regular text-[18px] block">Green Apple</span>
                <div className="flex justify-between">
                  <div className="mt-1.5">
                    <span className="me-0.5 text-gray-900 font-poppins font-medium text-[24px]">$14.99</span>
                    <del className="text-gray-400 font-poppins font-medium text-[24px]">$20.99</del>
                  </div>
                </div>
              </div>
              <div className="flex">
                <StarIcon className="w-[18px] h-[18px]" rating={5} />
                <span className="text-gray-500 font-poppins font-Regular text-[12px]"> (524 Feedback)</span>
              </div>
              <span className="text-gray-400 font-poppins font-regular text-[14px] mt-1">Hurry up! Offer ends In:</span>
            </div>

            <div className="flex justify-center items-center space-x-2 producttimer">
              {Object.entries(timeLeft).map(([unit, value], index, array) => (
                <div key={unit} className="flex items-center">
                  <div className="bg-opacity-30 p-2 rounded-md">
                    <span className="text-[18px] text-gray-900 font-poppins ps-1 leading-none">
                      {String(value).padStart(2, '0')}
                    </span>
                    <span className="block text-[10px] text-gray-400 font-poppins leading-none">
                      {unit.toUpperCase()}
                    </span>
                  </div>
                  {unit !== 'days' && index < array.length - 1 && (
                    <span className="text-[20px] text-gray-500 leading-none -ms-0.5 mb-4">:</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* کارت‌های کوچک */}
        {products.map((prod) => (
          <div key={prod.id} className="productupcard cursor-pointer">
            <div className="productcard relative w-[264px] h-[327px] border bg-white border-gray-100">
              <Link to={`/product-details/${prod.id}`} className="absolute inset-0 z-10 md:hidden" aria-label={`مشاهده ${prod.name}`} />

              <div className="customiconwrapper">
                <div className="customicon">
                  <svg
                    onClick={() => dispatch(toggleWishlist(prod))}
                    style={{ cursor: "pointer" }}
                    width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_2214_13084)">
                      <circle cx="24" cy="20" r="19.5" fill={wishlist.some(product => product.id === prod.id) ? "#00B207" : "white"} stroke="#F2F2F2" />
                      <path d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z" stroke={wishlist.some(product => product.id === prod.id) ? "#FFFFFF" : "#1A1A1A"} strokeWidth="1.5" />
                    </g>
                    <defs>
                      <filter id="filter0_d_2214_13084" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2214_13084" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2214_13084" result="shape" />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div className="customicon">
                  <Link to={`/product-details/${prod.id}`}>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="20" cy="20" r="19.5" fill="white" stroke="#F2F2F2" />
                      <path d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>

              <img className={`p-[16px] absolute ${prod.hid}`} src="../../../public/images/Tag.png" alt="Tag" />
              <img className="productimage" src={prod.src} alt="Image" />

              <div className="flex flex-col gap-2.5 pb-[12px] px-[12px]">
                <div>
                  <Link to={`/product-details/${prod.id}`} className="productname text-gray-700 block cursor-pointer">{prod.name}</Link>
                  <div className="flex justify-between">
                    <div className="mt-1.5">
                      <span className="me-0.5 text-gray-900 font-poppins font-medium">{prod.price}</span>
                      <del className={`${prod.hid} text-gray-400`}>$20.99</del>
                    </div>
                    <svg
                      onClick={() => dispatch(toggleCart(prod))}
                      style={{ cursor: "pointer" }}
                      className="cart-icon -mt-2.5 relative z-20"
                      width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="20" cy="20.5" r="20" fill={cart.some(item => item.id === prod.id) ? "#00B207" : "#F2F2F2"} />
                      <path d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333" stroke={cart.some(item => item.id === prod.id) ? "#FFFFFF" : "#1A1A1A"} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <div>
                  <StarIcon rating={4} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotDeals;