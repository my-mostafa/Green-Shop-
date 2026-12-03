import React, { useState, useEffect } from 'react';
import './DiscountBannarShop.css';

const DiscountBannarShop = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 2,
    mins: 18,
    Secs: 46,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const { days, hours, mins, Secs } = prev;
        if (Secs > 0) return { ...prev, Secs: Secs - 1 };
        if (mins > 0) return { ...prev, mins: mins - 1, Secs: 59 };
        if (hours > 0) return { ...prev, hours: hours - 1, mins: 59, Secs: 59 };
        if (days > 0) return { ...prev, days: days - 1, hours: 23, mins: 59, Secs: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-[1320px] mx-auto mt-6 px-3 relative">
      <div
        className="imgsectionShop relative overflow-hidden min-h-[300px] md:min-h-[358px]
                   flex flex-col items-center text-center
                   md:items-start md:text-left
                   px-5 py-10 md:ps-[60px] md:pt-[60px] rounded-lg"
      >
        {/* بج تخفیف: زیر ۱۰۲۴ بالا-راست، از ۱۰۲۴ به بالا وسط بنر */}
        <img
          className="absolute right-3 top-3 w-[64px] sm:w-[80px]
                     md:right-6 md:top-6 md:w-[88px]
                     lg:right-auto lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2
                     lg:w-[104px] xl:w-[120px]
                     h-auto max-h-[80%] object-contain pointer-events-none"
          src="/images/Frame 5.png"
          alt="Frame5"
        />

        <span className="text-white font-poppins font-medium text-[12px] md:text-[14px]">
          BEST DEALS
        </span>

        {/* زیر ۷۶۸ زرد، از ۷۶۸ به بالا سفید */}
        <h3 className="text-[28px] sm:text-[32px] md:text-[40px] mt-3 text-[#FFD43B] md:text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] md:drop-shadow-none font-poppins font-semibold">
          Sale of the Month
        </h3>

        <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-1 my-5">
          {Object.entries(timeLeft).map(([unit, value], index, array) => (
            <div key={unit} className="flex items-center">
              <div className="p-1 sm:p-2 rounded-md">
                {/* زیر ۷۶۸ سفید، از ۷۶۸ به بالا سبز */}
                <span className="text-xl sm:text-2xl font-semibold text-white md:text-[#00B207] font-poppins">
                  {String(value).padStart(2, '0')}
                </span>
                <span className="block text-[#ffffffe0] text-[10px] sm:text-xs font-poppins">
                  {unit.toUpperCase()}
                </span>
              </div>
              {index < array.length - 1 && (
                <span className="text-xl text-white/60 mb-4">:</span>
              )}
            </div>
          ))}
        </div>

        <button
          className="rounded-full bg-[#00B207] text-white
                     w-[130px] h-[40px] md:w-[152px] md:h-[45px]
                     flex items-center justify-center cursor-pointer"
        >
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default DiscountBannarShop;