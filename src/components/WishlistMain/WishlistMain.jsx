import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem } from "../../redux/wishlistSlice";
import { addItem } from "../../redux/cartSlice";
import { Link } from "react-router-dom";

const WishlistMain = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);
  const cartItems = useSelector((state) => state.cart.items);

  const [products, setProducts] = useState(wishlist);
  const [removingId, setRemovingId] = useState(null);

  const handleDelete = (id) => {
    dispatch(removeItem(id));
    setRemovingId(id.id);
    setTimeout(() => {
      setProducts(products.filter((product) => product.id !== id.id));
      setRemovingId(null);
    }, 300);
  };

  return (
    <div>
      <div className="flex items-center justify-center mt-8 mb-[32px]">
        <h2 className="font-poppins font-semibold text-gray-900 text-[32px]">
          My Wishlist
        </h2>
      </div>

      <div className="w-[1320px] text-gray-100 mb-[80px] mx-auto border rounded-lg overflow-hidden min-h-[200px]">
        {/* Header */}
        <div className="grid grid-cols-4 px-12 py-4 border-b">
          <span className="text-sm font-medium text-gray-500">PRODUCT</span>
          <span className="text-sm font-medium text-gray-500">PRICE</span>
          <span className="text-sm font-medium text-gray-500">STOCK STATUS</span>
          <span></span>
        </div>

        {/* Products */}
        {products.length > 0 ? (
          products.map((item) => {
            const isInCart = cartItems.some((cartItem) => cartItem.id === item.id);
            const isOutOfStock = item.inStock; // true = Out of Stock

            return (
              <div
                key={item.id}
                className={`grid grid-cols-4 items-center px-6 py-4 border-b last:border-b-0 transform transition-all duration-300 ${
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
                <div className="text-[16px] font-medium text-gray-900">
                  {item.price}
                </div>

                {/* Stock */}
                <div>
                  {!item.inStock ? (
                    <span className="px-3 py-1 rounded-md bg-green-100 text-green-700 text-sm">
                      In Stock
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-md bg-red-100 text-red-500 text-sm">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3">
                  <button
                    disabled={isOutOfStock || isInCart}
                    onClick={() => dispatch(addItem(item))}
                    className={`px-4 py-2  rounded-full text-sm font-semibold ${
                      isOutOfStock || isInCart
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-[#00B207] cursor-pointer text-white hover:bg-green-600"
                    }`}
                  >
                    {isInCart ? "In Cart" : "Add to Cart"}
                  </button>

                  {/* Delete Button */}
                  <button
                    className="w-6 h-6 cursor-pointer"
                    onClick={() => handleDelete(item)}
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
            );
          })
        ) : (
          <div>
            <div className="flex items-center justify-center h-[270px] text-gray-400 text-lg">
              Your wishlist is empty.
            </div>
            <div className="flex items-center justify-center mb-5">
              <Link to="/Shop">
                <button className="bg-[#00B207] w-[168px] h-[45px] cursor-pointer text-white text-sm font-semibold px-4 py-2 rounded-full">
                  Return to shop
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistMain;