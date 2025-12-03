import { useState } from "react";
import { Link } from "react-router-dom";

const MyShoppingCart = () => {
  const initialProducts = [
    {
      id: 1,
      name: "Green Capsicum",
      price: 14.0,
      quantity: 5,
      image: "../../../public/images/Wishlist.png",
    },
    {
      id: 2,
      name: "Red Capsicum",
      price: 14.0,
      quantity: 1,
      image: "../../../public/images/Wishlist1.png",
    },
    {
      id: 3,
      name: "Red Capsicum",
      price: 14.0,
      quantity: 1,
      image: "../../../public/images/Wishlist1.png",
    },
    {
      id: 4,
      name: "Red Capsicum",
      price: 14.0,
      quantity: 1,
      image: "../../../public/images/Wishlist1.png",
    },
    {
      id: 5,
      name: "Red Capsicum",
      price: 14.0,
      quantity: 1,
      image: "../../../public/images/Wishlist1.png",
    },
  ];

    const [couponCode, setCouponCode] = useState('');
  
    const handleApplyCoupon = () => {
      // منطق اعمال کوپن در اینجا قرار می‌گیرد
      console.log('add couponCode', couponCode);
    };

  const [products, setProducts] = useState(initialProducts);
  const [removingId, setRemovingId] = useState(null);

  const handleDelete = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      setProducts(products.filter((product) => product.id !== id));
      setRemovingId(null);
    }, 300);
  };

  const handleQuantityChange = (id, type) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                type === "inc"
                  ? item.quantity + 1
                  : item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  return (
    <div>
      <div className="flex items-center justify-center mt-8 mb-[32px]">
        <h2 className="font-poppins font-semibold text-gray-900 text-[32px]">
          My Shopping Cart
        </h2>
      </div>

     <div className=" grid grid-cols-3 w-[1320px] mx-auto">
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
          products.map((item) => (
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
                  src={item.image}
                  alt={item.name}
                  className="w-[100px] h-[100px]"
                />
                <span className="text-[16px] font-normal text-gray-900">
                  {item.name}
                </span>
              </div>

              {/* Price */}
              <div className="text-[16px] -ms-1 font-medium text-gray-900">
                ${item.price.toFixed(2)}
              </div>

              {/* Quantity */}
             
              <div className="flex w-28 -ms-7 items-center border border-gray-100 rounded-full p-2">
  <button
    onClick={() => handleQuantityChange(item.id, "dec")}
    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 transition"
  >
    -
  </button>
  <span className="w-8 text-center font-medium text-gray-900">
    {item.quantity}
  </span>
  <button
    onClick={() => handleQuantityChange(item.id, "inc")}
    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 transition"
  >
    +
  </button>
</div>


              {/* Subtotal */}
              <div className="text-[16px] font-semibold -ms-2 text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              {/* Delete Button */}
              <div className="flex items-center justify-end">
                <button
                  className="w-6 h-6"
                  onClick={() => handleDelete(item.id)}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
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
          ))
        ) : (
          <div className="flex items-center justify-center h-[270px] text-gray-400 text-lg">
            Your cart is empty.
          </div>
        )}
       </div>

        {/* Footer Buttons */}
        {products.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4">
            <Link to="/Shop">
            <button className="bg-gray-100 w-[168px] h-[45px] text-gray-700 text-sm font-semibold px-4 py-2 rounded-full">
              Return to shop
            </button>
            </Link>
            <button className="bg-gray-100 w-[168px] h-[45px] text-gray-700 text-sm font-semibold px-4 py-2 rounded-full">
              Update Cart
            </button>
          </div>
        )}
        
      </div>


     
      
      <div className=" border-gray-100 border col-span-1 rounded-[8px] w-[424px] h-[296px] p-6  mx-auto">
      {/* عنوان اصلی */}
      <h2 className="text-[20px] font-medium text-gray-900 mb-4">Cart Total</h2>
      
      {/* جزئیات قیمت */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span className="text-gray-700 text-[14px] font-regular">Subtotal:</span>
          <span className="text-gray-700 text-[14px] font-medium">$84.00</span>
        </div>
        <hr className="border-gray-200 my-4" />
        <div className="flex justify-between">
          <span className="text-gray-700 text-[14px] font-regular">Shipping:</span>
          <span className="text-gray-700 text-[14px] font-medium">Free</span>
        </div>
      </div>

      {/* خط جداکننده */}
      <hr className="border-gray-200 my-4" />

      {/* جمع کل */}
      <div className="flex justify-between mb-6">
        <span className="text-gray-700 text-[14px] font-regular">Total:</span>
        <span className="text-gray-700 text-[14px] font-semibold">$84.00</span>
      </div>

      {/* دکمه اقدام */}
      <button 
        className="w-full h-[51px] bg-[#00B207] text-white text-[16px] font-semibold rounded-full flex items-center justify-center"
        style={{ width: '376px' }}
      >
        Proceed to checkout
      </button>
    </div>
     </div>
     <div className="w-[1310px] mb-[80px] -mt-14 mx-auto">
     <div className="flex items-center justify-between p-7  bg-white rounded-lg border border-gray-100 w-[872px] h-[92px]">
      {/* عنوان بخش */}
      <span className="text-[20px] font-medium text-gray-900 mb-2 self-start">Coupon code</span>
      
      {/* فیلد ورودی و دکمه */}
      <div className="flex relative py-[55px]">
        <div className="bg-white border border-gray-100 rounded-full w-[660px] h-[52px] flex items-center justify-start ">
        <input
          type="text"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          placeholder="Enter code"
          className="outline-none ms-5 w-[400px] h-[24px] text-base font-normal text-gray-400"
        />
        </div>
        <div className="bg-gray-900 absolute right-0 rounded-full  w-[196px] h-[52px] flex items-center justify-center">
        <button
          onClick={handleApplyCoupon}
          className="text-white  w-[196px] h-[52px] "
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
