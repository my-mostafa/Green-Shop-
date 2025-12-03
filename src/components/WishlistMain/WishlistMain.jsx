import { useState } from "react";

const WishlistMain = () => {
  const initialProducts = [
    {
      id: 1,
      name: "Green Capsicum",
      price: 14.99,
      oldPrice: 20.99,
      inStock: true,
      image: "../../../public/images/Wishlist.png",
    },
    {
      id: 2,
      name: "Chinese Cabbage",
      price: 45.0,
      oldPrice: null,
      inStock: true,
      image: "../../../public/images/Wishlist1.png",
    },
    {
      id: 3,
      name: "Fresh Sujapuri Mango",
      price: 9.0,
      oldPrice: null,
      inStock: false,
      image: "../../../public/images/Wishlist2.png",
      // image: "https://i.ibb.co/bQkymQc/mango.png",
    },
  ];

  const [products, setProducts] = useState(initialProducts);
  const [removingId, setRemovingId] = useState(null);

  const handleDelete = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      setProducts(products.filter((product) => product.id !== id));
      setRemovingId(null);
    }, 300); // مدت زمان انیمیشن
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
          products.map((item) => (
            <div
              key={item.id}
              className={`grid grid-cols-4 items-center px-6 py-4 border-b last:border-b-0 transform transition-all duration-300 ${
                removingId === item.id ? "opacity-0 scale-90" : "opacity-100 scale-100"
              }`}
            >
              {/* Product */}
              <div className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-[100px] h-[100px]" />
                <span className="text-[16px] font-normal text-gray-900">
                  {item.name}
                </span>
              </div>

              {/* Price */}
              <div className="text-[16px] font-medium text-gray-900">
                ${item.price.toFixed(2)}{" "}
                {item.oldPrice && (
                  <span className="text-[16px] font-normal text-gray-400 line-through ml-1">
                    ${item.oldPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Stock */}
              <div>
                {item.inStock ? (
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
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    item.inStock
                      ? "bg-[#00B207] text-white"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Add to Cart
                </button>

                {/* Delete Button */}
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
            Your wishlist is empty.
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistMain;
