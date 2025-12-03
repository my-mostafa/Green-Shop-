
// // راهنمایی : 
// خب ماکه دکمه باز کردن مودال رو گذاشتیم توی هدر زیر مجموعه هدر مین 
// چه طوری ؟ اومدم همین کامپوننت رو ایمپورت کردم و اون قسمتی که میخوام با لیکی روش پاپ اپ باز بشه رو دادم قرار دادم به عنوان ورودی پراپس تریگرر 
// برو ببین متوجه میشی 

// نکته 2 : برا استفاده برای باکس محصول بیا پراپس  autoOpen={true} هم بهش بده 
// این کاری که میکنه اینه که 5 ثانیه بعد ار کیلیک بسته میشه پاپ اپ 

// -----------------------------------------
//  مثال 
// استفاده در هر کامپوننتی که دکمه باز کردن پاپ اپ وجود داره 

//  <ShoppingPopup
//   trigger={<button>Open Cart</button>} من svg دادم به جای این دکمه 
//   autoOpen={true} // اگر میخوای 5 ثانیه بعد باز شدن بسته شه 

// />
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactDOM from "react-dom";

// آیکون حذف محصول
const RemoveIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 23C18.0748 23 23 18.0748 23 12C23 5.92525 18.0748 1 12 1C5.92525 1 1 5.92525 1 12C1 18.0748 5.92525 23 12 23Z"
      stroke="#CCCCCC"
      strokeMiterlimit="10"
    />
    <path
      d="M16 8L8 16"
      stroke="#666666"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 16L8 8"
      stroke="#666666"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// آیکون بستن پاپ‌آپ
const CloseIcon = () => (
  <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
    <path
      d="M18.75 6.25L6.25 18.75"
      stroke="#1A1A1A"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.25 6.25L18.75 18.75"
      stroke="#1A1A1A"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShoppingPopup = ({ trigger, autoOpen = false }) => {
  const [open, setOpen] = useState(false);

  // محصولات تستی
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Fresh Indian Orange",
      weight: "1 Kg",
      price: 12.0,
      image: "../../../public/images/Rectangle5.png",
    },
    {
      id: 2,
      name: "Green Apple",
      weight: "1 Kg",
      price: 14.0,
      image: "../../../public/images/Rectangle51.png",
    },
  ]);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  // حذف محصول
  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // جلوگیری از جابه‌جایی صفحه هنگام باز بودن پاپ‌آپ
  useEffect(() => {
    if (open) {
      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    } else {
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = "0px";
    }
  }, [open]);

  // باز شدن خودکار با autoOpen
  useEffect(() => {
    if (autoOpen) {
      setOpen(true);
      const timer = setTimeout(() => setOpen(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [autoOpen]);

  // محتوای پاپ‌آپ
  const popupContent = (
    <>
      {/* بک دراپ */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-[90]"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full flex flex-col justify-between w-[456px] p-[20px] bg-white shadow-lg z-[100] transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3">
          <h2 className="text-[20px] font-medium text-gray-900">
            Shopping Cart ({cartItems.length})
          </h2>
          <button onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        {/* لیست محصولات */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-4">
          <AnimatePresence>
            {cartItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className={`flex items-center mt-2 gap-3 pb-4 ${
                  index !== cartItems.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[120px] h-[100px] object-contain"
                />
                <div className="flex-1">
                  <p className="text-[14px] text-gray-900 font-normal">
                    {item.name}
                  </p>
                  <div className="flex">
                    <p className="text-[14px] text-gray-500 font-normal">
                      {item.weight}
                    </p>
                    <span className="mt-2 mx-1">
                      <svg width="7" height="8" viewBox="0 0 7 8" fill="none">
                        <path
                          d="M5.082 8L3.262 5.144L1.512 8H0.182L2.66 4.192L0.182 0.327999H1.624L3.444 3.17L5.18 0.327999H6.51L4.046 4.122L6.524 8H5.082Z"
                          fill="#808080"
                        />
                      </svg>
                    </span>
                    <p className="text-[14px] text-gray-900 font-semibold">
                      {item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)}>
                  <RemoveIcon />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {cartItems.length === 0 && (
            <p className="text-center text-gray-500">Your cart is empty.</p>
          )}
        </div>

        {/* Footer */}
        <div className="p-4">
          <div className="flex justify-between mb-4 text-[14px] text-gray-900">
            <span className="font-normal">{cartItems.length} Product</span>
            <span className="font-semibold">${total.toFixed(2)}</span>
          </div>
          <button className="w-full h-[45px] rounded-full bg-[#00B207] text-white font-medium mb-3">
            Checkout
          </button>
          <button className="w-full h-[45px] rounded-full bg-gray-100 text-[#00B207] font-medium">
            Go To Cart
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* دکمه باز کردن */}
      {trigger && <div onClick={() => setOpen(true)}>{trigger}</div>}

      {/* پاپ‌آپ همیشه در body رندر میشه */}
      {ReactDOM.createPortal(popupContent, document.body)}
    </>
  );
};

export default ShoppingPopup;

