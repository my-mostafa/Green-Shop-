import { useSelector, useDispatch } from "react-redux";      
import { removeItem } from "../../redux/cartSlice";                     
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactDOM from "react-dom";
import { useRef } from "react";
import { Link } from "react-router-dom";

const RemoveIcon = () => (
  <svg className="cursor-pointer" width="24" height="24" viewBox="0 0 24 24" fill="none">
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

const CloseIcon = () => (
  <svg className="cursor-pointer" width="25" height="25" viewBox="0 0 25 25" fill="none">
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

const ShoppingPopup = ({ trigger, openTrigger = 0 }) => {

  const getPriceNumber = (price) => {
    if (typeof price === 'number') return price;
    if (typeof price === 'string') {
      const cleaned = price.replace(/[^0-9.]/g, '');
      const num = parseFloat(cleaned);
      return isNaN(num) ? 0 : num;
    }
    return 0;
  };

  const [open, setOpen] = useState(false);
  const prevTriggerRef = useRef(openTrigger);
  const timerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + getPriceNumber(item.price) * (item.quantity || 1),
    0
  );

  const handleRemoveItem = (id) => {
    dispatch(removeItem({ id }));
  };

  useEffect(() => {
    if (open) {
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    } else {
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = "0px";
    }
  }, [open]);

  useEffect(() => {
    if (openTrigger !== prevTriggerRef.current) {
      setOpen(true);
      timerRef.current = setTimeout(() => setOpen(false), 2000);
      prevTriggerRef.current = openTrigger;
      return () => clearTimeout(timerRef.current);
    }
  }, [openTrigger]);

  useEffect(() => {
    if (isHovering && timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [isHovering]);

  const popupContent = (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-[90]"
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full flex flex-col justify-between w-[456px] p-[20px] bg-white shadow-lg z-[100] transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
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
                  src={item.src}
                  alt={item.name}
                  className="w-[120px] h-[100px] object-contain"
                />
                <div className="flex-1">
                  <p className="text-[14px] text-gray-900 font-normal">
                    {item.name}
                  </p>
                  <div className="flex items-center">
                    <p className="text-[14px] text-gray-500 font-normal">
                      {item.weight}
                    </p>
                    {/* فقط برای تعداد بیشتر از ۱ نمایش دهد */}
                    {item.quantity > 1 && (
                      <span className="text-[14px] text-gray-500 font-normal mx-1">
                        x{item.quantity}
                      </span>
                    )}
                   
                    <p className="text-[14px] text-gray-900 font-semibold">
                      ${getPriceNumber(item.price).toFixed(2)}
                    </p>
                  </div>
                </div>
                <button onClick={() => handleRemoveItem(item.id)}>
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
            <span className="font-semibold">
              ${total.toFixed(2)}
            </span>
          </div>
          <button className="w-full h-[45px] rounded-full bg-[#00B207] text-white font-medium mb-3">
            Checkout
          </button>
         <Link to="/shopping-cart">
         <button className="w-full cursor-pointer h-[45px] rounded-full bg-gray-100 text-[#00B207] font-medium">
            Go To Cart
          </button>
         </Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      {trigger && <div onClick={() => setOpen(true)}>{trigger}</div>}
      {ReactDOM.createPortal(popupContent, document.body)}
    </>
  );
};

export default ShoppingPopup;