import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeItem,
  incrementQuantity,
  decrementQuantity,
} from "../../redux/cartSlice";

// تابع کمکی برای حذف علامت دلار و تبدیل به عدد
const getPriceNumber = (price) => {
  if (typeof price === "number") return price;
  if (typeof price === "string") {
    const cleaned = price.replace(/[^0-9.]/g, "");
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }
  return 0;
};

const MyShoppingCart = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.cart.items);

  const [couponCode, setCouponCode] = useState("");
  const [removingId, setRemovingId] = useState(null);

  // آستانه ارسال رایگان (قابل تنظیم)
  const FREE_SHIPPING_THRESHOLD = 75;
  const SHIPPING_COST = 10; // هزینه ارسال معمولی به دلار

  const handleApplyCoupon = () => {
    console.log("apply coupon:", couponCode);
  };

  const handleDelete = (item) => {
    setRemovingId(item.id);
    setTimeout(() => {
      dispatch(removeItem(item));
      setRemovingId(null);
    }, 300);
  };

  const handleQuantityChange = (id, type) => {
    if (type === "inc") {
      dispatch(incrementQuantity(id));
    } else {
      dispatch(decrementQuantity(id));
    }
  };

  // محاسبه مبالغ با تبدیل قیمت به عدد
  const subtotal = products.reduce((sum, item) => {
    const price = getPriceNumber(item.price);
    return sum + price * item.quantity;
  }, 0);

  // هزینه ارسال: اگر مبلغ از آستانه بیشتر یا مساوی باشد رایگان، در غیر این صورت ثابت
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shippingCost;

  // مبلغ باقی‌مانده برای رسیدن به ارسال رایگان
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div>
      <div className="flex items-center justify-center mt-8 mb-[32px]">
        <h2 className="font-poppins font-semibold text-gray-900 text-[32px]">
          My Shopping Cart
        </h2>
      </div>

      <div className="grid grid-cols-3 w-[1320px] mx-auto">
        <div className="w-[872px] col-span-2 text-gray-100 mb-[80px] mx-auto border rounded-lg overflow-hidden min-h-[200px]">
          {/* Header */}
          <div className="grid grid-cols-[4fr_1.25fr_1.25fr_1.25fr_0.5fr] px-12 py-4 border-b">
            <span className="text-sm font-medium text-gray-500">PRODUCT</span>
            <span className="text-sm font-medium text-gray-500">PRICE</span>
            <span className="text-sm font-medium text-gray-500">QUANTITY</span>
            <span className="text-sm font-medium text-gray-500">SUBTOTAL</span>
            <span></span>
          </div>

          {/* Products */}
          <div className="max-h-[402px] overflow-y-auto">
            {products.length > 0 ? (
              products.map((item) => {
                const itemPrice = getPriceNumber(item.price);
                const itemSubtotal = itemPrice * item.quantity;

                return (
                  <div
                    key={item.id}
                    className={`grid grid-cols-[4fr_1.25fr_1.25fr_1.25fr_0.25fr] items-center px-6 py-4 border-b last:border-b-0 transform transition-all duration-300 ${
                      removingId === item.id
                        ? "opacity-0 scale-90"
                        : "opacity-100 scale-100"
                    }`}
                  >
                    {/* Product */}
                    <div className="flex items-center gap-3">
                      <img
                        src={item.src}
                        alt={item.name}
                        className="w-[100px] h-[100px]"
                      />
                      <span className="text-[16px] font-normal text-gray-900">
                        {item.name}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="text-[16px] -ms-1 font-medium text-gray-900">
                      ${itemPrice.toFixed(2)}
                    </div>

                    {/* Quantity */}
                    <div className="flex w-28 -ms-7 items-center border border-gray-100 rounded-full p-2">
                      <button
                        onClick={() => handleQuantityChange(item.id, "dec")}
                        className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 transition"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, "inc")}
                        className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 transition"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="text-[16px] font-semibold -ms-2 text-gray-900">
                      ${itemSubtotal.toFixed(2)}
                    </div>

                    {/* Delete Button */}
                    <div className="flex items-center justify-end">
                      <button
                        className="w-6 h-6"
                        onClick={() => handleDelete(item)}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <g clipPath="url(#clip0_2585_6078)">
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
                          </g>
                          <defs>
                            <clipPath id="clip0_2585_6078">
                              <rect width="24" height="24" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="flex items-center justify-center h-[270px] text-gray-400 text-lg">
                Your cart is empty.
              </div>
            )}
          </div>

          {/* Footer Buttons */}
          {/* {products.length > 0 && ( */}
            <div className="flex items-center justify-between px-6 py-4">
              <Link to="/Shop">
                <button className="bg-gray-100 w-[168px] h-[45px] cursor-pointer text-gray-700 text-sm font-semibold px-4 py-2 rounded-full">
                  Return to shop
                </button>
              </Link>
              <Link to="/Wishlist">
              <button className="bg-gray-100 w-[168px] cursor-pointer h-[45px] text-gray-700 text-sm font-semibold px-4 py-2 rounded-full">
              My Wishlist
              </button>
              </Link>
            </div>
          {/* )} */}
        </div>

        {/* Cart Total */}
        <div className="border-gray-100 border col-span-1 rounded-[8px] w-[424px] h-auto p-6 mx-auto">
          <h2 className="text-[20px] font-medium text-gray-900 mb-4">
            Cart Total
          </h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-700 text-[14px] font-regular">
                Subtotal:
              </span>
              <span className="text-gray-700 text-[14px] font-medium">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <hr className="border-gray-200 my-4" />
            <div className="flex justify-between">
              <span className="text-gray-700 text-[14px] font-regular">
                Shipping:
              </span>
              <span className="text-gray-700 text-[14px] font-medium">
                {shippingCost === 0 ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  `$${shippingCost.toFixed(2)}`
                )}
              </span>
            </div>
            {remainingForFreeShipping > 0 && (
              <div className="text-xs text-gray-500 mt-1">
                +${remainingForFreeShipping.toFixed(2)} more for free shipping
              </div>
            )}
          </div>
          <hr className="border-gray-200 my-4" />
          <div className="flex justify-between mb-6">
            <span className="text-gray-700 text-[14px] font-regular">
              Total:
            </span>
            <span className="text-gray-700 text-[14px] font-semibold">
              ${total.toFixed(2)}
            </span>
          </div>
          <button
            className="w-full h-[51px] cursor-pointer bg-[#00B207] text-white text-[16px] font-semibold rounded-full flex items-center justify-center"
            style={{ width: "376px" }}
          >
            Proceed to checkout
          </button>
        </div>
      </div>

     

      {/* Coupon Code */}
      <div className="w-[1310px] mb-[80px] -mt-14 mx-auto">
        <div className="flex items-center justify-between p-7 bg-white rounded-lg border border-gray-100 w-[872px] h-[92px]">
          <span className="text-[20px] font-medium text-gray-900 mb-2 self-start">
            Coupon code
          </span>
          <div className="flex relative py-[55px]">
            <div className="bg-white border border-gray-100 rounded-full w-[660px] h-[52px] flex items-center justify-start">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter code"
                className="outline-none ms-5 w-[400px] h-[24px] text-base font-normal text-gray-400"
              />
            </div>
            <div className="bg-gray-900 absolute right-0 rounded-full w-[196px] h-[52px] flex items-center justify-center">
              <button
                onClick={handleApplyCoupon}
                className="text-white w-[196px] h-[52px] cursor-pointer"
              >
                Apply Coupon
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyShoppingCart;