import { useState } from "react";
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

  const handleOpenModal = (banner) => {
    setSelectedBanner(banner);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedBanner(null);
  };

  return (
    <>
      <div className="flex w-full max-w-[1320px] mx-auto my-5 gap-5">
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
<path d="M18.75 6.25L6.25 18.75" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.25 6.25L18.75 18.75" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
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
               
                
                <span className="text-[40px] w-[428px] text-center font-semibold  text-gray-900 break-words">Subcribe to Our Newsletter</span>
                <p className="text-[40px] w-[400px] text-center mt-2 font-normal  highlight2 ">
                  Subscribe to our newletter and Save your <span className="highlight font-semibold">20% money</span> with discount code today.
                </p>

                {/* گروه ورودی و دکمه */}
                <div className="flex relative py-[10px] ">
  <div className="bg-white rounded-full w-[450px] border border-gray-200 h-[52px] flex items-center justify-start">
    <input className="ms-6 outline-none w-[400px] h-[24px] text-base font-normal text-gray-500" type="text" placeholder="Enter your email" />
    </div>
<div className="bg-[#00B207] absolute right-0 rounded-full  w-[162px] h-[52px] flex items-center justify-center">
  <button className="text-white mb-1  w-[82px] h-[20px] ">
  Subscribe
  </button>
</div>
</div>
                
                {/* بخش "Do not show" */}
               <div className="flex justify-center w-full">
               <div className="BannarDoNotShow ">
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