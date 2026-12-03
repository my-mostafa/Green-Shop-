import { useState, useEffect, useRef } from "react";
import './Bannar.css'

const banners = [
  {
    id: 1,
    img: "/images/Bannar Big.png",
    title: "Big Summer Sale",
    description: "Enjoy up to 75% OFF on fresh organic products this summer!",
    button: "Shop Now",
  },
  {
    id: 2,
    img: "/images/Bannar.png",
    title: "Fresh & Organic",
    description: "Get the freshest organic fruits and vegetables delivered daily.",
    button: "Subscribe",
  },
  {
    id: 3,
    img: "/images/Bannar(1).png",
    title: "Special Offer",
    description: "Sign up today and save 20% on your first purchase.",
    button: "Get Offer",
  },
];

const Bannar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderVisible, setIsSliderVisible] = useState(false);
  const sliderContainerRef = useRef(null);
  const scrollRef = useRef(null);
  const slideRefs = useRef([]);

 

  // Scroll to active slide when currentSlide changes (for small screens carousel)
  useEffect(() => {
    if (scrollRef.current && slideRefs.current[currentSlide]) {
      const container = scrollRef.current;
      const slide = slideRefs.current[currentSlide];
  
      const containerWidth = container.offsetWidth;
      const slideLeft = slide.offsetLeft;
      const slideWidth = slide.offsetWidth;
      const scrollLeft = slideLeft - (containerWidth / 2) + (slideWidth / 2);
  
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth',
      });
    }
  }, [currentSlide]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsSliderVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 } // وقتی حداقل ۱۰٪ اسلایدر دیده شود
    );
  
    if (sliderContainerRef.current) {
      observer.observe(sliderContainerRef.current);
    }
  
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isSliderVisible) return; // اگر دیده نمی‌شود، تایمری نساز
  
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
  
    return () => clearInterval(interval);
  }, [isSliderVisible]);

  const handleOpenModal = (banner) => {
    setSelectedBanner(banner);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedBanner(null);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <>
      {/* ========== چیدمان دسکتاپ (نمایش در lg به بالا) ========== */}
      <div className="hidden lg:flex w-full max-w-[1320px] mx-auto my-5 gap-5">
        <div>
          <img
            className="w-full h-auto ps-5 cursor-pointer"
            src={banners[0].img}
            alt={banners[0].title}
            onClick={() => handleOpenModal(banners[0])}
          />
        </div>

        <div className="flex flex-col gap-5">
          <img
            className="w-full h-auto cursor-pointer"
            src={banners[1].img}
            alt={banners[1].title}
            onClick={() => handleOpenModal(banners[1])}
          />
          <img
            className="w-full h-auto cursor-pointer"
            src={banners[2].img}
            alt={banners[2].title}
            onClick={() => handleOpenModal(banners[2])}
          />
        </div>
      </div>

      {/* ========== اسلایدر برای لپ‌تاپ/تبلت/موبایل (نمایش در کمتر از lg) ========== */}
      <div ref={sliderContainerRef} className="lg:hidden w-full max-w-[1320px] mx-auto my-5 relative max-[768px]:-mt-[50px]">
        {/* ===== اسلایدر بزرگ‌تر از ۹۵۰ پیکسل (با دکمه‌ها) ===== */}
        <div className="hidden min-[950px]:block relative group">
          <div className="relative w-full aspect-[16/7] max-h-[50vh] max-[1000px]:max-h-[33vh] overflow-hidden rounded-xl">
            <img
              src={banners[currentSlide].img}
              alt={banners[currentSlide].title}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => handleOpenModal(banners[currentSlide])}
            />
            {/* نقطه‌های ناوبری روی تصویر */}
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-green-600' : 'bg-gray-300'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>

          {/* دکمه‌های قبلی/بعدی */}
          <div className="absolute bottom-12 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              className="bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
              onClick={prevSlide}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className="bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
              onClick={nextSlide}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 6L15 12L9 18" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ===== اسلایدر کوچک‌تر از ۹۵۰ پیکسل (کاروسل با نمایش لبه تصاویر کناری) ===== */}
        <div className="min-[950px]:hidden">
          <div
            ref={scrollRef}
            className="overflow-x-auto flex gap-4 px-4 snap-x snap-mandatory scroll-smooth 
                       [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none]
                       max-[518px]:gap-2 max-[518px]:px-2"
          >
            {banners.map((banner, index) => (
              <div
                key={banner.id}
                ref={(el) => (slideRefs.current[index] = el)}
                className="snap-center flex-shrink-0 w-[85%] max-[518px]:w-[92%]"
              >
                <div className="relative w-full aspect-[16/7] max-h-[33vh] overflow-hidden rounded-xl">
                  <img
                    src={banner.img}
                    alt={banner.title}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => handleOpenModal(banner)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isOpen && selectedBanner && (
        <div className="BannarOverlay" onClick={handleCloseModal}>
          <div
            className="BannarContent"
            onClick={(e) => e.stopPropagation()}
          >
            {/* دکمه بستن */}
            <button className="BannarClose" onClick={handleCloseModal}>
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.75 6.25L6.25 18.75" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6.25 6.25L18.75 18.75" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* محتوای مودال */}
            <div className="BannarBody">
              {/* بخش سمت چپ - تصویر */}
              <div className="BannarImageSection">
                <img src="../../../public/images/BG.png" alt="Fresh & Organic" />
              </div>

              {/* بخش سمت راست - محتوا */}
              <div className="BannarContentSection">
                <span className="text-[40px] w-[428px] text-center font-semibold text-gray-900 break-words">
                  Subcribe to Our Newsletter
                </span>
                <p className="text-[40px] w-[400px] text-center mt-2 font-normal highlight2">
                  Subscribe to our newletter and Save your{" "}
                  <span className="highlight font-semibold">20% money</span> with discount code today.
                </p>

                {/* گروه ورودی و دکمه */}
                <div className="flex relative py-[10px]">
                  <div className="bg-white rounded-full w-[450px] border border-gray-200 h-[52px] flex items-center justify-start">
                    <input
                      className="ms-6 outline-none w-[400px] h-[24px] text-base font-normal text-gray-500"
                      type="text"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="bg-[#00B207] absolute right-0 rounded-full w-[162px] h-[52px] flex items-center justify-center">
                    <button className="text-white mb-1 w-[82px] h-[20px]">Subscribe</button>
                  </div>
                </div>

                {/* بخش "Do not show" */}
                <div className="flex justify-center w-full">
                  <div className="BannarDoNotShow">
                    <input type="checkbox" id="doNotShow" />
                    <label htmlFor="doNotShow">Do not show this window</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Bannar;