import React, { useState, useEffect } from 'react';
import ShopNowButton from '../ShopNowButton/ShopNowButton';
import './DiscountBannarShop.css'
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
    <div className="w-full max-w-[1320px] mx-auto mt-[24px] px-3 relative">
      <img className='absolute left-125 top-13'  src="../../../public/images/Frame 5.png" alt="Frame5" />
       <div className="imgsectionShop h-[358px] flex flex-col items-start ps-[60px] pt-[60px]">
        <span className="text-white font-poppins font-medium  text-[14px]">BEST DEALS</span>
      <h3 className="text-[40px] mt-[12px] text-white  font-poppins font-semibold">Sale of the Month</h3>
      
      <div className="flex justify-center items-center space-x-2 my-[20px] ">
  {Object.entries(timeLeft).map(([unit, value], index, array) => (
    <div key={unit} className="flex items-center">
      <div className="bg-opacity-30 p-2 rounded-md">
        <span className="text-2xl text-[#00B207] font-poppins">{String(value).padStart(2, '0')}</span>
        <span className="block text-[#ffffffe0] text-xs font-poppins">{unit.toUpperCase()}</span>
      </div>
      {index < array.length - 1 && (
        <span className="text-xl text-white/60 -ms-0.5 mb-4">:</span>
      )}
    </div>
  ))}
</div>

<div className="flex items-center justify-center rounded-full bg-[#00B207] w-[152px] h-[45px] cursor-pointer">
  <button className="flex items-center justify-center gap-3  text-white cursor-pointer">
    Shop Now
  </button>
</div>


      </div>

    </div>
  );
};

export default DiscountBannarShop;
