import React, { useState, useEffect } from 'react';
import ShopNowButton from '../ShopNowButton/ShopNowButton';
import "./BannarMain.css"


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

  
  return (
    <div className="py-[60px]  grid grid-cols-3 w-full max-w-[1320px] mx-auto">
      <div className="imgsection1 h-[536px] flex flex-col items-center">
        <span className="text-white mt-[35px] font-poppins font-medium ">BEST DEALS</span>
      <h3 className="text-4xl mt-[16px] text-white  font-poppins font-semibold">Sale of the Month</h3>
      
      <div className="flex justify-center items-center space-x-2 mt-[8px]">
  {Object.entries(timeLeft).map(([unit, value], index, array) => (
    <div key={unit} className="flex items-center">
      <div className="bg-opacity-30 p-2 rounded-md">
        <span className="text-2xl text-white font-poppins">{String(value).padStart(2, '0')}</span>
        <span className="block text-white text-xs font-poppins">{unit.toUpperCase()}</span>
      </div>
      {index < array.length - 1 && (
        <span className="text-xl text-white/60 -ms-0.5 mb-4">:</span>
      )}
    </div>
  ))}
</div>

      <ShopNowButton  
         //className=""  هست اضافه کردن استایل اختیاری
        //onClick={فانکشن}  اون فانکشن اجرا کننده موقع کلیک رو بهش بدی یه پراپس هم داره برای این که 
      />

      </div>
      <div className="imgsection2 h-[536px] flex flex-col items-center">
      <span className="text-white mt-[35px] font-poppins font-medium ">85% Fat Free</span>
      <h3 className="text-4xl mt-[16px] text-white font-poppins font-semibold ">Low-Fat Meat</h3>
      <div className='mt-[12px] mb-[28px] '>
        <span className='text-white me-2'>Started at</span>
        <span className='text-orange-400'>$79.99</span>
      </div>
      <ShopNowButton/>
      </div>
      <div className="imgsection3 h-[536px] flex flex-col items-center">
      <span className="text-gray-900 mt-[35px] font-poppins font-medium ">Summer Sale</span>
      <h3 className="text-4xl mt-[16px] text-gray-900 font-poppins font-semibold ">100% Fresh Fruit</h3>
      <div className='mt-[12px] mb-[28px] '>
        <span className='text-gray-900 me-2'>Up to</span>
        <span className='ffer bg-gray-900 w-full px-[12px] py-[6px] rounded'>64% OFF</span>
      </div>
      <ShopNowButton/>
      </div>
    </div>
  );
 
};

export default BannarMain;












