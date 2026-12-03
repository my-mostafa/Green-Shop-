import { useRef, useState, useEffect } from "react";
import StarIcon from '../StarIcon/StarIcon'

const testimonialsData = [
  {
    id: 1,
    name: "Robert Fox",
    role: "Customer",
    text: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    image: "../../../public/images/clientImage.png",
    rating: 5
  },
  {
    id: 2,
    name: "Dianne Russell",
    role: "Customer",
    text: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    image: "../../../public/images/clientImage(1).png",
    rating: 5
  },
 
  {
    id: 3,
    name: "Eleanor Pena",
    role: "Customer",
    text: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    image: "../../../public/images/clientImage(2).png",
    rating: 5
  },
  {
    id: 4,
    name: "Courtney Henry",
    role: "Customer",
    text: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    image: "../../../public/images/clientImage.png",
    rating: 4
  },
  {
    id: 5,
    name: "Jacob Jones",
    role: "Customer",
    text: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    image: "../../../public/images/clientImage(1).png",
    rating: 5
  }
];

const ClientTestimonials = () => {
  const scrollRef = useRef(null);

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  // state برای hover
  const [hoverLeft, setHoverLeft] = useState(false);
  const [hoverRight, setHoverRight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const el = scrollRef.current;
      if (!el) return;
      setIsAtStart(el.scrollLeft === 0);
      setIsAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth);
    };

    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", handleScroll);
      handleScroll();
    }

    return () => el?.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -440, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    scrollRef.current?.scrollBy({ left: 440, behavior: "smooth" });
  };

  return (
    <div className="bg-gray-100 font-poppins max-[1320px]:px-3">
      <div className="w-full max-w-[1320px] mx-auto mt-[60px] max-[640px]:mt-[40px] pb-[32px]">
        <div className="flex justify-between items-center pt-[60px] max-[640px]:pt-[40px]">
          <h2 className="text-3xl font-poppins font-semibold text-gray-900 ms-2
                         max-[1200px]:text-2xl
                         max-[640px]:text-xl">
            Client Testimonials
          </h2>
          <span className="flex gap-3 max-[640px]:hidden">
            {/* دکمه چپ */}
            <svg
              onClick={handleScrollLeft}
              onMouseEnter={() => setHoverLeft(true)}
              onMouseLeave={() => setHoverLeft(false)}
              className="cursor-pointer"
              width="45"
              height="45"
              viewBox="0 0 45 45"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="22.5"
                cy="22.5"
                r="22"
                transform="matrix(-1 0 0 1 45 0)"
                style={{
                  fill: isAtStart
                    ? "#E6E6E6"
                    : hoverLeft
                    ? "#00B307"
                    : "white",
                  stroke: "#E6E6E6",
                  transition: "fill 0.3s"
                }}
              />
              <path
                d="M14.25 22.2261H29.25"
                style={{
                  stroke: isAtStart
                    ? "#A0A0A0"
                    : hoverLeft
                    ? "white"
                    : "#1A1A1A",
                  transition: "stroke 0.3s"
                }}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20.3 16.2012L14.25 22.2252L20.3 28.2502"
                style={{
                  stroke: isAtStart
                    ? "#A0A0A0"
                    : hoverLeft
                    ? "white"
                    : "#1A1A1A",
                  transition: "stroke 0.3s"
                }}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* دکمه راست */}
            <svg
              onClick={handleScrollRight}
              onMouseEnter={() => setHoverRight(true)}
              onMouseLeave={() => setHoverRight(false)}
              className="cursor-pointer"
              width="45"
              height="45"
              viewBox="0 0 45 45"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="22.5"
                cy="22.5"
                r="22.5"
                style={{
                  fill: isAtEnd
                    ? "#E6E6E6"
                    : hoverRight
                    ? "#00B307"
                    : "white",
                  stroke: "#E6E6E6",
                  transition: "fill 0.3s"
                }}
              />
              <path
                d="M30.75 22.2261H15.75"
                style={{
                  stroke: isAtEnd
                    ? "#A0A0A0"
                    : hoverRight
                    ? "white"
                    : "#1A1A1A",
                  transition: "stroke 0.3s"
                }}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24.7 16.2012L30.75 22.2252L24.7 28.2502"
                style={{
                  stroke: isAtEnd
                    ? "#A0A0A0"
                    : hoverRight
                    ? "white"
                    : "#1A1A1A",
                  transition: "stroke 0.3s"
                }}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        {/* اسکرول مخفی */}
        <div
          ref={scrollRef}
          className="overflow-x-auto scroll-smooth mt-8 mb-[60px] [&::-webkit-scrollbar]:hidden touch-pan-x"
          style={{
            msOverflowStyle: "none",
            scrollbarWidth: "none"
          }}
        >
          <div className="flex gap-5 min-w-max">
            {testimonialsData.map((item) => (
              <div
                key={item.id}
                className="p-[24px] bg-white rounded-lg shadow-lg w-[424px] flex-shrink-0
                           max-[1200px]:w-[360px]
                           max-[640px]:w-[300px] max-[640px]:p-[20px]
                           max-[400px]:w-[280px]"
              >
                <div>
                  <svg
                    width="32"
                    height="26"
                    viewBox="0 0 32 26"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      opacity="0.3"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M23.8222 0C20.4357 0 17.6851 2.65696 17.6851 5.9336C17.6851 9.20821 20.4357 11.8672 23.8222 11.8672C29.6404 11.8672 26.2689 22.171 18.931 23.2443C18.5848 23.2936 18.2688 23.4578 18.0403 23.7071C17.8117 23.9563 17.6857 24.2742 17.6851 24.6032C17.6851 25.4456 18.487 26.1119 19.3751 25.9843C32.7122 24.0847 37.4546 0.00202497 23.8222 0.00202497V0ZM6.13933 0C2.74847 0 0 2.65493 0 5.9336C0 9.20619 2.74847 11.8631 6.13933 11.8631C11.9553 11.8631 8.58385 22.171 1.24597 23.2443C0.900119 23.2936 0.58443 23.4575 0.355931 23.7063C0.127431 23.9551 0.00118682 24.2725 0 24.6011C0 25.4436 0.801907 26.1098 1.68788 25.9823C15.0293 24.0827 19.7717 0 6.13933 0Z"
                      fill="#00B307"
                    />
                  </svg>
                </div>
                <p className="mt-[16px] text-sm font-normal text-gray-700
                              max-[1200px]:text-[13px]
                              max-[640px]:text-xs">
                  {item.text}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <span className="flex mt-2 gap-4">
                    <img src={item.image} alt={item.name} />
                    <span className="flex flex-col justify-center">
                      <span className="text-base font-medium text-gray-900
                                       max-[1200px]:text-sm">
                        {item.name}
                      </span>
                      <span className="text-sm font-normal text-gray-400
                                       max-[1200px]:text-xs">
                        {item.role}
                      </span>
                    </span>
                  </span>
                  <StarIcon rating={item.rating} className="w-[20px] h-[20px]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientTestimonials;