import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./Scroll.css";

export function Scroll() {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  // اسکرول خودکار هنگام تغییر مسیر
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location]);

  // چک کردن اسکرول برای نمایش دکمه
  useEffect(() => {
    const checkScrollTop = () => {
      setIsVisible(window.scrollY > 450);
    };

    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  // بازگشت به بالا با حرکت نرم
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {isVisible && (
        <button
          className="scrolltopbtn show"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </button>
      )}
    </>
  );
}