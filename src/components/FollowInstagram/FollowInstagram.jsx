import React from 'react';
import './FollowInstagram.css';
import EcobazarAccordionMobile from '../EcobazarAccordionMobile/EcobazarAccordionMobile';

/* ============================================================
   ۱) کامپوننت FollowInstagram (نمایش بالای 768px)
   ============================================================ */
const FollowInstagram = () => {
  const images = [
    '/images/Instagram Post.png',
    '/images/Instagram Post(1).png',
    '/images/Instagram Post(2).png',
    '/images/Instagram Post(3).png',
    '/images/Instagram Post(4).png',
    '/images/Instagram Post(5).png',
  ];

  return (
    <section className="w-full py-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-0">

        <div className="flex items-center justify-center mb-8">
          <h2
            className="font-poppins font-semibold text-gray-900 text-center leading-tight"
            style={{ fontSize: 'clamp(20px, 3vw, 40px)' }}
          >
            Follow us on Instagram
          </h2>
        </div>

        {/* گالری: همیشه ۶ ستون، بدون اسکرول */}
        <div className="flex gap-2 sm:gap-3 md:gap-4 lg:gap-6">
          {images.map((src, index) => (
            <div
              className="followimgwrapper flex-1 min-w-0 aspect-square"
              key={index}
            >
              <img src={src} alt={`image${index + 1}`} />
              <div className="followoverlay">
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/images/Icons.png"
                    alt="instagram icon"
                    className="followicon"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

/* ============================================================
   ۳) کامپوننت اصلی: ResponsiveSection
   ============================================================ */
const ResponsiveSection = () => {
  return (
    <>
      {/* بالای 768px → Follow Instagram */}
      <div className="hidden md:block">
        <FollowInstagram />
      </div>

      {/* زیر 768px → Ecobazar Accordion Mobile */}
      <div className="block md:hidden">
        <EcobazarAccordionMobile />
      </div>
    </>
  );
};

export default ResponsiveSection;