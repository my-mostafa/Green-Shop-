import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./Scroll.css";

export function Scroll() {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  // اسکرول خودکار هنگام تغییر مسیر
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" }); // فوری بالا میره
  }, [location]);

  // چک کردن اسکرول برای دکمه بازگشت به بالا
  const checkScrollTop = () => {
    if (window.scrollY > 450) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  // تابع بازگشت به بالا با حرکت نرم
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {isVisible && (
        <button
          className="btn btn-secondary scrolltopbtn show"
          onClick={scrollToTop}
        >
          ↑
        </button>
      )}
    </>
  );
}
