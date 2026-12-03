import React, { useState, useEffect } from 'react';
import ShopNowButton from '../ShopNowButton/ShopNowButton';
import "./BannarMain.css";

const BannarMain = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 2,
    minutes: 18,
    seconds: 46,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const { days, hours, minutes, seconds } = prev;
        if (seconds > 0) return { ...prev, seconds: seconds - 1 };
        if (minutes > 0) return { ...prev, minutes: minutes - 1, seconds: 59 };
        if (hours > 0) return { ...prev, hours: hours - 1, minutes: 59, seconds: 59 };
        if (days > 0) return { ...prev, days: days - 1, hours: 23, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // کلاس مشترک برای دکمه‌ها
  const buttonClass = "ShopNowButtondiv cursor-pointer rounded-3xl font-poppins font-semibold mt-2 md:mt-3 xl:mt-[15px] text-sm md:text-base xl:text-base";

  return (
    <div className="py-[40px] px-0 md:py-[50px] md:px-3 xl:py-[60px] xl:px-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-0 w-full max-w-[1320px] mx-auto">
      
      {/* کارت اول: تایمر */}
      <div className="imgsection1 h-[280px] md:h-[320px] xl:h-[536px] flex flex-col items-center md:col-span-2 xl:col-span-1 rounded-none md:rounded-2xl xl:rounded-none overflow-hidden">
        <span className="text-white mt-[16px] md:mt-[20px] xl:mt-[35px] font-poppins font-medium text-sm md:text-base xl:text-base">
          BEST DEALS
        </span>
        <h3 className="text-xl md:text-2xl xl:text-4xl mt-[6px] md:mt-[8px] xl:mt-[16px] text-white font-poppins font-semibold">
          Sale of the Month
        </h3>

        <div className="flex justify-center items-center space-x-2 mt-[6px] md:mt-[10px] xl:mt-[8px]">
          {Object.entries(timeLeft).map(([unit, value], index, array) => (
            <div key={unit} className="flex items-center">
              <div className="bg-opacity-30 p-2 rounded-md">
                <span className="text-lg md:text-xl xl:text-2xl text-white font-poppins">
                  {String(value).padStart(2, '0')}
                </span>
                <span className="block text-white text-[10px] md:text-xs xl:text-xs font-poppins">
                  {unit.toUpperCase()}
                </span>
              </div>
              {index < array.length - 1 && (
                <span className="text-lg md:text-xl xl:text-xl text-white/60 -ms-0.5 mb-4">:</span>
              )}
            </div>
          ))}
        </div>

        <ShopNowButton className={buttonClass} />
      </div>

      {/* کارت دوم */}
      <div className="imgsection2 h-[280px] md:h-[320px] xl:h-[536px] hidden md:flex flex-col items-center rounded-none md:rounded-2xl xl:rounded-none overflow-hidden">
        <span className="text-white mt-[16px] md:mt-[20px] xl:mt-[35px] font-poppins font-medium text-sm md:text-base xl:text-base">
          85% Fat Free
        </span>
        <h3 className="text-xl md:text-2xl xl:text-4xl mt-[6px] md:mt-[8px] xl:mt-[16px] text-white font-poppins font-semibold">
          Low-Fat Meat
        </h3>
        <div className="mt-[8px] md:mt-[12px] xl:mt-[12px] mb-[16px] md:mb-[20px] xl:mb-[37px]">
          <span className="text-white me-2 text-sm md:text-base xl:text-base">Started at</span>
          <span className="text-orange-400 text-sm md:text-base xl:text-base">$79.99</span>
        </div>
        <ShopNowButton className={buttonClass} />
      </div>

      {/* کارت سوم */}
      <div className="imgsection3 h-[280px] md:h-[320px] xl:h-[536px] hidden md:flex flex-col items-center rounded-none md:rounded-2xl xl:rounded-none overflow-hidden">
        <span className="text-gray-900 mt-[16px] md:mt-[20px] xl:mt-[35px] font-poppins font-medium text-sm md:text-base xl:text-base">
          Summer Sale
        </span>
        <h3 className="text-xl md:text-2xl xl:text-4xl mt-[6px] md:mt-[8px] xl:mt-[16px] text-gray-900 font-poppins font-semibold">
          100% Fresh Fruit
        </h3>
        <div className="mt-[8px] md:mt-[12px] xl:mt-[12px] mb-[16px] md:mb-[20px] xl:mb-[37px]">
          <span className="text-gray-900 me-2 text-sm md:text-base xl:text-base">Up to</span>
          <span className="ffer bg-gray-900 w-full px-[10px] md:px-[12px] xl:px-[12px] py-[4px] md:py-[6px] xl:py-[6px] rounded text-sm md:text-base xl:text-base">64% OFF</span>
        </div>
        <ShopNowButton className={buttonClass} />
      </div>
      
    </div>
  );
};

export default BannarMain;