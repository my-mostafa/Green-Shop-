// DiscountBannar.jsx
import React, { useState, useEffect, useRef } from 'react';

const DiscountBannar = () => {
  const slides = [
    {
      smallTitle: 'SUMMER SALE',
      highlight: '37%',
      rest: 'OFF',
      description: [
        'Free on all your order, Free Shipping and 30 days',
        'money-back guarantee',
      ],
      buttonText: 'Shop Now',
    },
    {
      smallTitle: 'WINTER SALE',
      highlight: '50%',
      rest: 'OFF',
      description: [
        'Special discount on selected items',
        'Limited time offer',
      ],
      buttonText: 'Shop Now',
    },
    {
      smallTitle: 'NEW ARRIVALS',
      highlight: '20%',
      rest: 'OFF',
      description: [
        'Check out our latest collection',
        'Free shipping over $50',
      ],
      buttonText: 'Discover',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hoverLeft, setHoverLeft] = useState(false);
  const [hoverRight, setHoverRight] = useState(false);
  const intervalRef = useRef(null);
  const touchStartX = useRef(null);

  const goToSlide = (index) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // پخش خودکار فقط وقتی hover نباشد
  useEffect(() => {
    if (!isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isHovered]);

  // مدیریت swipe با touch-action: pan-y
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) {
        nextSlide(); // swipe به چپ
      } else {
        prevSlide(); // swipe به راست
      }
    }
    touchStartX.current = null;
  };

  const handleTouchCancel = () => {
    touchStartX.current = null;
  };

  const slide = slides[currentSlide];

  return (
    <div className="w-full max-w-[1320px] mx-auto mt-[60px]">
      <div
        className="relative w-full h-auto overflow-hidden group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        style={{ touchAction: 'pan-y' }} // مهم برای swipe
      >
        {/* عکس ثابت */}
        <img
          src="/images/Discount Bannar.png"
          alt="Discount Banner"
          className="w-full h-auto block object-cover max-[600px]:h-[250px] max-[600px]:object-cover"
        />

        {/* overlay محتوا: در سایز بزرگ در نیمه راست، در زیر 400px تمام عرض و مرکز */}
        <div className="absolute top-0 right-0 bottom-0 left-1/2 flex flex-col justify-center items-center p-[clamp(0.5rem,2vw,1.5rem)] max-[400px]:left-0 max-[400px]:right-0">
          <div
            key={currentSlide}
            className="flex flex-col items-center text-center w-full max-w-full gap-[clamp(0.25rem,1vw,0.5rem)] animate-fade-in"
          >
            {/* عنوان کوچک */}
            <p className="uppercase tracking-[0.15em] font-medium text-white text-[clamp(0.7rem,1.5vw,1.125rem)]">
              {slide.smallTitle}
            </p>

            {/* تیتر اصلی */}
            <h2 className="font-bold leading-tight mt-1 text-[clamp(2rem,5vw,3.5rem)]">
              <span className="text-[#FF7A00]">{slide.highlight}</span>{' '}
              <span className="text-white">{slide.rest}</span>
            </h2>

            {/* توضیحات - در موبایل مخفی */}
            <div className="hidden md:flex flex-col text-[#C0C0C0] leading-relaxed mt-1 text-[clamp(0.7rem,1.5vw,1.125rem)]">
              {slide.description.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>

            {/* دکمه */}
            <button className="w-fit mt-[clamp(0.75rem,2vw,1.5rem)] px-[clamp(1.25rem,2.5vw,2.5rem)] py-[clamp(0.5rem,1vw,0.875rem)] bg-[#00C51D] text-white font-semibold rounded-full flex items-center gap-2 hover:bg-[#009c17] transition-colors duration-300 text-[clamp(0.8rem,1.5vw,1.125rem)]">
              {slide.buttonText}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-[clamp(1rem,1.5vw,1.25rem)] h-[clamp(1rem,1.5vw,1.25rem)]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* کنترل‌های ناوبری: فلش‌ها در چپ، نقطه‌ها در راست - در موبایل فقط نقطه‌ها وسط */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between max-[600px]:justify-center items-end p-4 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
          {/* فلش‌های چپ (چسبیده به هم) - در موبایل مخفی */}
          <div className="flex items-center gap-0 max-[600px]:hidden">
            <button
              onClick={prevSlide}
              onMouseEnter={() => setHoverLeft(true)}
              onMouseLeave={() => setHoverLeft(false)}
              className="cursor-pointer"
              aria-label="Previous slide"
            >
              <svg
                className="w-8 h-8 md:w-10 md:h-10 lg:w-11 lg:h-11"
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
                    fill: hoverLeft ? "#000000" : "white",
                    stroke: "none",
                    transition: "fill 0.3s",
                  }}
                />
                <path
                  d="M14.25 22.2261H29.25"
                  style={{
                    stroke: hoverLeft ? "white" : "#1A1A1A",
                    transition: "stroke 0.3s",
                  }}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20.3 16.2012L14.25 22.2252L20.3 28.2502"
                  style={{
                    stroke: hoverLeft ? "white" : "#1A1A1A",
                    transition: "stroke 0.3s",
                  }}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              onMouseEnter={() => setHoverRight(true)}
              onMouseLeave={() => setHoverRight(false)}
              className="cursor-pointer"
              aria-label="Next slide"
            >
              <svg
                className="w-8 h-8 md:w-10 md:h-10 lg:w-11 lg:h-11"
                viewBox="0 0 45 45"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="22.5"
                  cy="22.5"
                  r="22.5"
                  style={{
                    fill: hoverRight ? "#000000" : "white",
                    stroke: "none",
                    transition: "fill 0.3s",
                  }}
                />
                <path
                  d="M30.75 22.2261H15.75"
                  style={{
                    stroke: hoverRight ? "white" : "#1A1A1A",
                    transition: "stroke 0.3s",
                  }}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M24.7 16.2012L30.75 22.2252L24.7 28.2502"
                  style={{
                    stroke: hoverRight ? "white" : "#1A1A1A",
                    transition: "stroke 0.3s",
                  }}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* نقطه‌های راهنما - در موبایل کمی بالاتر و کوچک‌تر */}
          <div className="flex gap-2 mb-[5px] max-[600px]:mb-[-2px]">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 max-[600px]:w-2 max-[600px]:h-2 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-black' : 'bg-white/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* استایل انیمیشن fade-in */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in {
            animation: fadeIn 0.6s ease-out;
          }
        `}
      </style>
    </div>
  );
};

export default DiscountBannar;