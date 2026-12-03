import { useState, useRef, useEffect } from "react";
import StarIcon from "../StarIcon/StarIcon";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../../redux/wishlistSlice";
import { toggleCart, incrementQuantity, decrementQuantity, addItem } from "../../redux/cartSlice"; // addItem رو هم اضافه کن

import "./ProductQuicknomodal.css"

const ProductQuicknomodal = ({pro}) => {
  const dispatch = useDispatch();
const cart = useSelector(state => state.cart.items);

// پیدا کردن این محصول در سبد
const cartItem = cart.find(item => item.id === pro.id);

// اگر در سبد بود تعداد واقعی، در غیر این صورت ۰
const quantity = cartItem ? cartItem.quantity : 0;
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollRef = useRef(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const wishlist = useSelector(state => state.wishlist.items);
  const handleIncrease = () => {
    if (cartItem) {
      // اگر محصول در سبد هست، یکی به تعدادش اضافه کن
      dispatch(incrementQuantity(pro.id));
    } else {
      // اگر در سبد نیست، با تعداد ۱ اضافه کن
      dispatch(addItem({
        id: pro.id,
        src: activeImage,
        name: pro.name,
        price: pro.price,
      }));
    }
  };
  
  const handleDecrease = () => {
    if (cartItem && cartItem.quantity > 1) {
      // اگر بیشتر از یکی بود، یکی کم کن
      dispatch(decrementQuantity(pro.id));
    } 
  };

  const product = pro

  const activeImage = product.images[activeIndex];

  // بررسی وضعیت اسکرول
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      setCanScrollUp(scrollTop > 0);
      setCanScrollDown(scrollTop + clientHeight < scrollHeight);
    }
  };

  useEffect(() => {
    checkScroll();
  }, [product.images.length]);

  const scrollUp = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: -100, behavior: "smooth" });
      setTimeout(checkScroll, 300);
    }
  };

  const scrollDown = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: 100, behavior: "smooth" });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <div className="bg-white w-[1320px] h-[636px] rounded mx-auto p-6 ">
      <div className="grid grid-cols-2 gap-8 m-4">
        {/* بخش تصاویر */}
        <div className="flex gap-4">
          {/* ستون thumbnails */}
          <div className="flex flex-col gap-10 items-center">
            {/* فلش بالا */}
            <button onClick={scrollUp} disabled={!canScrollUp}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 15.5L12 8.5L5 15.5"
                  stroke={canScrollUp ? "#999999" : "#cccccc"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* لیست عکس‌های کوچک */}
            <div
              ref={scrollRef}
              onScroll={checkScroll}
              className="flex flex-col justify-between  overflow-hidden h-[420px]  px-1"
            >
             {product.images.map((img, idx) => (
<img
  key={idx}
  src={img}
  alt="thumb"
  onClick={(e) => {
    setActiveIndex(idx);
    e.currentTarget.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }}
  className={`w-18 h-19 my-1 border-0 cursor-pointer object-cover transition
    ${
      activeImage === img
        ? "border-green-500 ring-2 ring-green-400"
        : "border-gray-200"
    }`}
/>
))}

            </div>

            {/* فلش پایین */}
            <button onClick={scrollDown} disabled={!canScrollDown}>
              <svg
                className="rotate-180"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 15.5L12 8.5L5 15.5"
                  stroke={canScrollDown ? "#999999" : "#cccccc"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* تصویر اصلی */}
          <div className="flex-1">
            <img
              src={activeImage}
              alt={product.name}
              className="w-[556px]  object-contain"
            />
          </div>
        </div>

        {/* بخش جزئیات محصول */}
        <div className="flex flex-col gap-4 ">
          <span className="text-gray-900 font-semibold text-[36px] ">{product.name} <img className="inline" src="../../../public/images/tag3.png" alt="tag3" /></span>
         <div className="flex -mt-3">
         <StarIcon rating={product.rating} className={"w-[18px] h-[18px] "}/> <span className="inline font-normal text-[14px] text-gray-500"> 4 Review</span><span className="mx-3 mt-2.5"><svg width="5" height="5" viewBox="0 0 5 5" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.22 4.158C1.884 4.158 1.576 4.07867 1.296 3.92C1.02533 3.752 0.806 3.53267 0.638 3.262C0.479333 2.982 0.4 2.674 0.4 2.338C0.4 1.82467 0.577333 1.39067 0.932 1.036C1.28667 0.681333 1.716 0.504 2.22 0.504C2.74267 0.504 3.18133 0.681333 3.536 1.036C3.89067 1.39067 4.068 1.82467 4.068 2.338C4.068 2.85133 3.89067 3.28533 3.536 3.64C3.18133 3.98533 2.74267 4.158 2.22 4.158Z" fill="#B3B3B3"/>
</svg>
</span> <span className="font-medium text-[14px] text-gray-800">SKU: <span className="font-normal text-[14px] text-gray-500">{product.sku}</span></span>
         </div>

          <div className="flex items-center gap-2 borderdpromodal">
            <del className="text-gray-400 text-[20px]">${product.oldPrice}</del>
            <span className="text-[24px] font-medium text-[#2C742F]">
              ${product.price}
            </span>
            <span className="text-red-500 text-sm font-medium bg-red-100 px-2 py-1 rounded-full">
              {product.discount}% OFF
            </span>
          </div>
          <div className="flex justify-between">
          <div className="flex gap-2 ">
            <span className="font-normal text-[14px] text-gray-900">Brand: </span><span className="flex flex-col w-10 gap-1 shadow p-2  -mt-2"><img className="inline" src="../../../public/images/ddbrand.png" alt="brandd" /><img className="inline" src="../../../public/images/ddbrand2.png" alt="brandd2" /></span>
          </div>
          <div className="flex">
            <span className="font-normal text-[14px] text-gray-900 ">Share item:</span>
            <div className="flex items-center justify-center -mt-2 me-8">
<div className="socialIcond ms-2">
<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_53_1062)">
<path d="M22.9981 14.4888H24.6414V11.6268C24.3579 11.5878 23.3829 11.5 22.2474 11.5C19.8781 11.5 18.2551 12.9903 18.2551 15.7293V18.25H15.6406V21.4495H18.2551V29.5H21.4606V21.4503H23.9694L24.3676 18.2508H21.4599V16.0465C21.4606 15.1218 21.7096 14.4888 22.9981 14.4888Z" fill="#4D4D4D"/>
</g>
<defs>
<clipPath id="clip0_53_1062">
<rect width="18" height="18" fill="white" transform="translate(11 11.5)"/>
</clipPath>
</defs>
</svg>
</div>
<div className="socialIcond">
<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M29 14.9189C28.3306 15.2125 27.6174 15.4071 26.8737 15.5016C27.6388 15.0449 28.2226 14.3271 28.4971 13.462C27.7839 13.8873 26.9964 14.1876 26.1571 14.3553C25.4799 13.6341 24.5146 13.1875 23.4616 13.1875C21.4186 13.1875 19.7739 14.8458 19.7739 16.8786C19.7739 17.1711 19.7986 17.4524 19.8594 17.7201C16.7915 17.5705 14.0769 16.1001 12.2533 13.8603C11.9349 14.4126 11.7481 15.0449 11.7481 15.7255C11.7481 17.0035 12.4062 18.1364 13.3872 18.7923C12.7944 18.781 12.2127 18.6089 11.72 18.3378C11.72 18.349 11.72 18.3636 11.72 18.3783C11.72 20.1715 12.9991 21.661 14.6765 22.0041C14.3761 22.0863 14.0487 22.1256 13.709 22.1256C13.4727 22.1256 13.2342 22.1121 13.0104 22.0626C13.4885 23.524 14.8453 24.5984 16.4585 24.6333C15.203 25.6154 13.6089 26.2071 11.8831 26.2071C11.5805 26.2071 11.2902 26.1936 11 26.1565C12.6346 27.2106 14.5719 27.8125 16.661 27.8125C23.4515 27.8125 27.164 22.1875 27.164 17.3118C27.164 17.1486 27.1584 16.9911 27.1505 16.8348C27.8829 16.315 28.4982 15.6659 29 14.9189Z" fill="#4D4D4D"/>
</svg>
</div>
<div className="socialIcond">
<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_53_1061)">
<path d="M20.2445 11.5C15.3111 11.5 12.6875 14.6614 12.6875 18.1086C12.6875 19.7073 13.5808 21.7008 15.0107 22.3331C15.2279 22.431 15.346 22.3894 15.3944 22.188C15.4371 22.035 15.625 21.2981 15.7161 20.9504C15.7443 20.8391 15.7296 20.7423 15.6396 20.6377C15.1649 20.0887 14.788 19.0885 14.788 18.1502C14.788 15.746 16.6994 13.4115 19.952 13.4115C22.7646 13.4115 24.7323 15.2386 24.7323 17.8521C24.7323 20.8053 23.1696 22.8484 21.1389 22.8484C20.015 22.8484 19.1779 21.9664 19.4434 20.8751C19.7641 19.5756 20.393 18.1783 20.393 17.2411C20.393 16.4007 19.9182 15.7055 18.9484 15.7055C17.8042 15.7055 16.8761 16.8384 16.8761 18.3594C16.8761 19.3259 17.2181 19.9784 17.2181 19.9784C17.2181 19.9784 16.0863 24.5506 15.8759 25.4045C15.5204 26.8502 15.9243 29.1914 15.9591 29.3928C15.9805 29.5042 16.1054 29.5391 16.1752 29.4479C16.2865 29.3017 17.6546 27.3497 18.0382 25.9389C18.1777 25.4248 18.7504 23.34 18.7504 23.34C19.1273 24.0207 20.2152 24.5911 21.374 24.5911C24.8212 24.5911 27.312 21.5613 27.312 17.8014C27.2997 14.1968 24.2148 11.5 20.2445 11.5Z" fill="#4D4D4D"/>
</g>
<defs>
<clipPath id="clip0_53_1061">
<rect width="18" height="18" fill="white" transform="translate(11 11.5)"/>
</clipPath>
</defs>
</svg>
</div>
<div className="socialIcond">
<svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_53_1060)">
<path d="M28.982 16.7921C28.9398 15.8357 28.7852 15.1781 28.5636 14.6084C28.335 14.0036 27.9834 13.4621 27.5227 13.012C27.0726 12.5549 26.5276 12.1997 25.9298 11.9747C25.3568 11.7532 24.7027 11.5985 23.7463 11.5563C22.7827 11.5106 22.4768 11.5 20.033 11.5C17.5892 11.5 17.2833 11.5106 16.3233 11.5528C15.3669 11.5949 14.7094 11.7497 14.1397 11.9711C13.5348 12.1997 12.9934 12.5513 12.5433 13.012C12.0861 13.4621 11.7311 14.0072 11.506 14.6049C11.2844 15.1781 11.1297 15.8321 11.0876 16.7885C11.0418 17.752 11.0312 18.0579 11.0312 20.5018C11.0312 22.9456 11.0418 23.2515 11.084 24.2115C11.1262 25.1679 11.281 25.8254 11.5025 26.3952C11.7311 26.9999 12.0861 27.5414 12.5433 27.9915C12.9934 28.4486 13.5384 28.8038 14.1362 29.0288C14.7094 29.2504 15.3633 29.405 16.3199 29.4472C17.2797 29.4895 17.5857 29.5 20.0296 29.5C22.4734 29.5 22.7793 29.4895 23.7393 29.4472C24.6957 29.405 25.3532 29.2504 25.9228 29.0288C27.1325 28.5611 28.0889 27.6047 28.5566 26.3952C28.778 25.822 28.9328 25.1679 28.975 24.2115C29.0172 23.2515 29.0277 22.9456 29.0277 20.5018C29.0277 18.0579 29.0242 17.752 28.982 16.7921ZM27.3611 24.1412C27.3223 25.0202 27.1747 25.4949 27.0516 25.8114C26.7491 26.5956 26.1268 27.2179 25.3426 27.5204C25.0261 27.6435 24.548 27.7911 23.6724 27.8297C22.723 27.872 22.4382 27.8825 20.0366 27.8825C17.6349 27.8825 17.3466 27.872 16.4006 27.8297C15.5215 27.7911 15.0468 27.6435 14.7304 27.5204C14.3401 27.3762 13.9849 27.1476 13.6966 26.8487C13.3978 26.5568 13.1692 26.2052 13.025 25.815C12.9019 25.4985 12.7542 25.0202 12.7156 24.1447C12.6733 23.1953 12.6629 22.9104 12.6629 20.5088C12.6629 18.1071 12.6733 17.8188 12.7156 16.873C12.7542 15.9939 12.9019 15.5192 13.025 15.2027C13.1692 14.8124 13.3978 14.4573 13.7002 14.1688C13.992 13.87 14.3436 13.6414 14.7339 13.4973C15.0504 13.3742 15.5287 13.2266 16.4042 13.1878C17.3536 13.1457 17.6385 13.1351 20.04 13.1351C22.4452 13.1351 22.73 13.1457 23.6759 13.1878C24.555 13.2266 25.0297 13.3742 25.3462 13.4973C25.7364 13.6414 26.0916 13.87 26.3799 14.1688C26.6788 14.4607 26.9074 14.8124 27.0516 15.2027C27.1747 15.5192 27.3223 15.9973 27.3611 16.873C27.4032 17.8224 27.4138 18.1071 27.4138 20.5088C27.4138 22.9104 27.4032 23.1918 27.3611 24.1412Z" fill="#4D4D4D"/>
<path d="M20.0331 15.8778C17.4804 15.8778 15.4092 17.9489 15.4092 20.5017C15.4092 23.0546 17.4804 25.1257 20.0331 25.1257C22.586 25.1257 24.6571 23.0546 24.6571 20.5017C24.6571 17.9489 22.586 15.8778 20.0331 15.8778ZM20.0331 23.5012C18.377 23.5012 17.0337 22.158 17.0337 20.5017C17.0337 18.8455 18.377 17.5023 20.0331 17.5023C21.6894 17.5023 23.0326 18.8455 23.0326 20.5017C23.0326 22.158 21.6894 23.5012 20.0331 23.5012Z" fill="#4D4D4D"/>
<path d="M25.9199 15.695C25.9199 16.2911 25.4365 16.7745 24.8402 16.7745C24.2441 16.7745 23.7607 16.2911 23.7607 15.695C23.7607 15.0987 24.2441 14.6155 24.8402 14.6155C25.4365 14.6155 25.9199 15.0987 25.9199 15.695Z" fill="#4D4D4D"/>
</g>
<defs>
<clipPath id="clip0_53_1060">
<rect width="18" height="18" fill="white" transform="translate(11 11.5)"/>
</clipPath>
</defs>
</svg>
</div>

</div>
          </div>
          </div>
          <p className="w-[568px] font-normal text-[14px] text-gray-500 mt-4 ">Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla nibh diam, blandit vel consequat nec, ultrices et ipsum. Nulla varius magna a consequat pulvinar. </p>
          
          
          

          <div className="flex items-center gap-5 mt-3 borderdpromodalline">
{/* Quantity Selector */}
<div className="flex items-center border border-gray-200 rounded-full p-2">
  <button
    onClick={handleDecrease}
    disabled={!cartItem || quantity <= 1}
    className={`w-8 h-8 flex items-center justify-center rounded-full transition ${
      !cartItem || quantity <= 1
        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
        : "bg-gray-100 text-gray-600 cursor-pointer"
    }`}
  >
    -
  </button>
  <span className="w-8 text-center font-medium">{quantity}</span>
  <button
    onClick={handleIncrease}
    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 cursor-pointer transition"
  >
    +
  </button>
</div>

{/* Add to Cart Button */}
<div className="customiconb">
<button
  onClick={() =>
    dispatch(
      toggleCart({
        id: pro.id,
        src: activeImage,
        name: pro.name,
        price: pro.price,
      })
    )
  }
  style={{ cursor: "pointer" }}
  className={`cursor-pointer w-[371px] h-[45px] font-poppins font-semibold rounded-full flex items-center justify-center ${
    cart.some((item) => item.id === pro.id)
      ? "bg-[#00B207] text-white"
      : "bg-gray-100 text-gray-900"
  }`}
>
  <span className="font-poppins font-semibold text-[14px] flex items-center">
    Add to Cart
    <svg
      className="inline ms-1"
      width="15"
      height="15"
      viewBox="0 0 18 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.66667 6.83333H3.16667L1.5 16H16.5L14.8333 6.83333H12.3333M5.66667 6.83333V4.33333C5.66667 2.49239 7.15905 1 9 1V1C10.8409 1 12.3333 2.49238 12.3333 4.33333V6.83333M5.66667 6.83333H12.3333M5.66667 6.83333V9.33333M12.3333 6.83333V9.33333"
        stroke={
          cart.some((item) => item.id === pro.id) ? "#FFFFFF" : "#1A1A1A"
        }
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
</button>
</div>

{/* Wishlist Button */}
<button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-green-200 transition">
  <svg
    onClick={() => {
      dispatch(toggleWishlist({ id: pro.id, src: activeImage, name: pro.name, price: pro.price }));
      console.log({ id: pro.id, src: activeImage, name: pro.name, price: pro.price });
      console.log(pro);
    }}
    style={{ cursor: "pointer" }}
    width="52"
    height="52"
    viewBox="0 0 52 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* دایره پس‌زمینه با رنگ شرطی دقیقاً مثل نمونهٔ اول */}
    <circle
      cx="26"
      cy="26"
      r="26"
      fill={
        wishlist.some(product => product.id === pro.id)
          ? "#00B207"
          : "#F2F2F2"
      }
    />
    {/* آیکون قلب با خطوط شرطی */}
    <path
      d="M25.9996 33.5451C9.33328 24.3334 20.9999 14.3334 25.9996 20.6567C30.9999 14.3334 42.6666 24.3334 25.9996 33.5451Z"
      stroke={
        wishlist.some(product => product.id === pro.id)
          ? "#FFFFFF"
          : "#1A1A1A"
      }
      strokeWidth="1.5"
    />
  </svg>
</button>
</div>


          <div className="mt-5">
            <span className="font-medium block mb-4">Category : <span className="text-gray-400">Vegetables</span></span>
            <span className="font-medium text-gray-700">Tags:</span>{" "}
            {product.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-block bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-md mr-2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuicknomodal;