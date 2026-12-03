import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../../redux/wishlistSlice";
import { Link, useNavigate } from "react-router-dom";
import { toggleCart } from "../../redux/cartSlice";
import { useState } from "react";
import StarIcon from "../StarIcon/StarIcon";
import "./Productsnonetitle.css";

const Productsnonetitle = () => {
  const [productsData] = useState([
    {
      id: 1,
      name: "Red Chili",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage1.png",
      tagClass: "p-[16px] absolute",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: false,
      hideOldPrice: false,
      blackTag: false,
    },
    {
      id: 2,
      name: "Big Potatos",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage2.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 3,
      name: "Chanise Cabbage",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage3.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 4,
      name: "Ladies Finger",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage4.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 5,
      name: "Red Tomato",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage5.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 6,
      name: "Eggplant",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage6.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 7,
      name: "Fresh Cauliflower",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage7.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 8,
      name: "Green Apple",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage8.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 9,
      name: "Fresh Mango",
      tag: "../../../public/images/Tagblack.png",
      src: "../../../public/images/Productsnonetitleimage9.png",
      tagClass: "p-[16px] absolute",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: false,
      hideOldPrice: false,
      blackTag: true,
    },
    {
      id: 10,
      name: "Green Capsicum",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage10.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 11,
      name: "Green Chili",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage11.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 12,
      name: "Green Cucumber",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage12.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 13,
      name: "Green Littuce",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage13.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 14,
      name: "Green Littuce2",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage3.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 15,
      name: "Ladies Finger",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage14.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
    {
      id: 16,
      name: "Green Capsicum",
      tag: "../../../public/images/Tag.png",
      src: "../../../public/images/Productsnonetitleimage15.png",
      tagClass: "p-[16px] absolute hidden",
      price: "$14.99",
      oldPrice: "$20.99",
      hideTag: true,
      hideOldPrice: true,
      blackTag: false,
    },
  ]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector((state) => state.wishlist.items);
  const cart = useSelector((state) => state.cart.items);

  const handleCardClick = (itemId) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      navigate(`/product-details/${itemId}`);
    }
  };

  return (
    <section className="w-full flex-1">
      <div className="mx-auto w-full max-w-[1320px] px-3 py-4 sm:px-4 sm:py-6 md:px-6 md:py-7 lg:px-8 lg:py-8">
        <div className="grid w-full grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-5">
          {productsData.map((item) => {
            const isWished = wishlist.some((p) => p.id === item.id);
            const isInCart = cart.some((p) => p.id === item.id);

            return (
              <article
                key={item.id}
                onClick={() => handleCardClick(item.id)}
                className="nono-productupcard group w-full cursor-pointer md:cursor-default"
              >
                <div className="nono-productcard relative flex h-full w-full flex-row overflow-hidden rounded-lg border border-gray-100 bg-white md:flex-col md:rounded-xl">
                  {/* ───── تصویر + Tag + آیکن‌های دسکتاپ ───── */}
                  <div className="nono-productimagewrapper relative flex aspect-square w-[120px] shrink-0 items-center justify-center p-2 min-[450px]:w-[150px] md:w-full md:p-4">
                    {/* Tag */}
                    <img
                      className={`pointer-events-none absolute left-2 top-2 z-[11] h-auto w-10 select-none md:left-3 md:top-3 md:w-14 ${
                        item.hideTag ? "hidden" : ""
                      }`}
                      src={item.tag}
                      alt={item.blackTag ? "Tagblack" : "Tag"}
                    />

                    {/* آیکن‌ها — فقط دسکتاپ */}
                    <div className="hidden md:block">
                      <div className="nono-customiconwrapper">
                        <button
                          type="button"
                          aria-label="افزودن به علاقه‌مندی"
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch(toggleWishlist(item));
                          }}
                          className="nono-customicon"
                        >
                          <svg
                            className="h-full w-full"
                            viewBox="3 0 41 41"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g filter="url(#filter0_d_2214_13084)">
                              <circle
                                cx="24"
                                cy="20"
                                r="19.5"
                                fill={isWished ? "#00B207" : "white"}
                                stroke="#F2F2F2"
                              />
                              <path
                                d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z"
                                stroke={isWished ? "#FFFFFF" : "#1A1A1A"}
                                strokeWidth="1.5"
                                fill={isWished ? "#00B207" : "none"}
                              />
                            </g>
                            <defs>
                              <filter
                                id="filter0_d_2214_13084"
                                x="0"
                                y="0"
                                width="48"
                                height="48"
                                filterUnits="userSpaceOnUse"
                                colorInterpolationFilters="sRGB"
                              >
                                <feFlood
                                  floodOpacity="0"
                                  result="BackgroundImageFix"
                                />
                                <feColorMatrix
                                  in="SourceAlpha"
                                  type="matrix"
                                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                  result="hardAlpha"
                                />
                                <feOffset dy="4" />
                                <feGaussianBlur stdDeviation="2" />
                                <feComposite in2="hardAlpha" operator="out" />
                                <feColorMatrix
                                  type="matrix"
                                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                                />
                                <feBlend
                                  mode="normal"
                                  in2="BackgroundImageFix"
                                  result="effect1_dropShadow_2214_13084"
                                />
                                <feBlend
                                  mode="normal"
                                  in="SourceGraphic"
                                  in2="effect1_dropShadow_2214_13084"
                                  result="shape"
                                />
                              </filter>
                            </defs>
                          </svg>
                        </button>

                        <Link
                          to={`/product-details/${item.id}`}
                          aria-label="مشاهده جزئیات محصول"
                          onClick={(e) => e.stopPropagation()}
                          className="nono-customicon"
                        >
                          <svg
                            className="h-full w-full"
                            viewBox="0 0 38 38"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="20"
                              cy="20"
                              r="19.5"
                              fill="white"
                              stroke="#F2F2F2"
                            />
                            <path
                              d="M20 13.541C13.75 13.541 11.25 20.0001 11.25 20.0001C11.25 20.0001 13.75 26.4577 20 26.4577C26.25 26.4577 28.75 20.0001 28.75 20.0001C28.75 20.0001 26.25 13.541 20 13.541V13.541Z"
                              stroke="#1A1A1A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M20 23.125C20.8288 23.125 21.6237 22.7958 22.2097 22.2097C22.7958 21.6237 23.125 20.8288 23.125 20C23.125 19.1712 22.7958 18.3763 22.2097 17.7903C21.6237 17.2042 20.8288 16.875 20 16.875C19.1712 16.875 18.3763 17.2042 17.7903 17.7903C17.2042 18.3763 16.875 19.1712 16.875 20C16.875 20.8288 17.2042 21.6237 17.7903 22.2097C18.3763 22.7958 19.1712 23.125 20 23.125V23.125Z"
                              stroke="#1A1A1A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Link>
                      </div>
                    </div>

                    {/* تصویر محصول */}
                    <img
                      className="nono-productimage h-full w-full object-contain transition-transform duration-300 md:group-hover:scale-105"
                      src={item.src}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* ───── اطلاعات ───── */}
                  <div className="flex min-h-[120px] min-w-0 flex-1 gap-2 p-3 md:min-h-0 md:flex-col md:gap-1 md:p-3.5">
                    {/* ستون متن */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 md:gap-1">
                      <div className="min-w-0">
                        <h3 className="nono-productname truncate text-sm font-medium text-gray-700 md:text-[15px]">
                          {item.name}
                        </h3>

                        <div className="mt-1.5 flex items-center justify-between gap-2 md:mt-1.5">
                          <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-1">
                            <span className="whitespace-nowrap text-sm font-semibold text-gray-900 md:text-base">
                              {item.price}
                            </span>
                            {!item.hideOldPrice && (
                              <del className="whitespace-nowrap text-[11px] text-gray-400 md:text-sm">
                                {item.oldPrice}
                              </del>
                            )}
                          </div>

                          {/* سبد خرید — فقط دسکتاپ */}
                          <button
                            type="button"
                            aria-label="افزودن به سبد خرید"
                            onClick={(e) => {
                              e.stopPropagation();
                              dispatch(toggleCart(item));
                            }}
                            className="nono-cartbtn hidden shrink-0 transition-transform active:scale-90 md:block"
                          >
                            <svg
                              className="h-9 w-9"
                              viewBox="0 0 40 41"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx="20"
                                cy="20.5"
                                r="20"
                                fill={isInCart ? "#00B207" : "#F2F2F2"}
                              />
                              <path
                                d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333"
                                stroke={isInCart ? "#FFFFFF" : "#1A1A1A"}
                                strokeWidth="1.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <StarIcon rating={4} />
                    </div>

                    {/* ستون دکمه‌ها — فقط موبایل */}
                    <div className="flex flex-col justify-between items-center md:hidden">
                      {/* قلب — بالا */}
                      <button
                        type="button"
                        aria-label="افزودن به علاقه‌مندی"
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(toggleWishlist(item));
                        }}
                        className="nono-customicon"
                      >
                        <svg
                          className="h-full w-full"
                          viewBox="3 0 41 41"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g filter="url(#filter0_d_mobile_wish)">
                            <circle
                              cx="24"
                              cy="20"
                              r="19.5"
                              fill={isWished ? "#00B207" : "white"}
                              stroke="#F2F2F2"
                            />
                            <path
                              d="M23.9996 27.5451C7.33328 18.3333 18.9999 8.3333 23.9996 14.6567C28.9999 8.3333 40.6666 18.3333 23.9996 27.5451Z"
                              stroke={isWished ? "#FFFFFF" : "#1A1A1A"}
                              strokeWidth="1.5"
                              fill={isWished ? "#00B207" : "none"}
                            />
                          </g>
                          <defs>
                            <filter
                              id="filter0_d_mobile_wish"
                              x="0"
                              y="0"
                              width="48"
                              height="48"
                              filterUnits="userSpaceOnUse"
                              colorInterpolationFilters="sRGB"
                            >
                              <feFlood
                                floodOpacity="0"
                                result="BackgroundImageFix"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset dy="4" />
                              <feGaussianBlur stdDeviation="2" />
                              <feComposite in2="hardAlpha" operator="out" />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="BackgroundImageFix"
                                result="effect1_dropShadow_mobile_wish"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="effect1_dropShadow_mobile_wish"
                                result="shape"
                              />
                            </filter>
                          </defs>
                        </svg>
                      </button>

                      {/* سبد — پایین */}
                      <button
                        type="button"
                        aria-label="افزودن به سبد خرید"
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(toggleCart(item));
                        }}
                        className="nono-cartbtn shrink-0 transition-transform active:scale-90"
                      >
                        <svg
                          className="h-8 w-8"
                          viewBox="0 0 40 41"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="20"
                            cy="20.5"
                            r="20"
                            fill={isInCart ? "#00B207" : "#F2F2F2"}
                          />
                          <path
                            d="M16.6667 18.8333H14.1667L12.5 28H27.5L25.8333 18.8333H23.3333M16.6667 18.8333V16.3333C16.6667 14.4924 18.1591 13 20 13V13C21.8409 13 23.3333 14.4924 23.3333 16.3333V18.8333M16.6667 18.8333H23.3333M16.6667 18.8333V21.3333M23.3333 18.8333V21.3333"
                            stroke={isInCart ? "#FFFFFF" : "#1A1A1A"}
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Productsnonetitle;