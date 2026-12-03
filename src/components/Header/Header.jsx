import { useEffect, useRef, useState } from "react";
import HeaderTop from "../../components/Header/HeaderTop";
import HeaderMain from "../../components/Header/HeaderMain";
import HeaderBottom from "../../components/Header/Headerbottom";

function Header({ htheme, hthemeb }) {
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  const topMainRef = useRef(null);
  const bottomRef = useRef(null);

  const [topMainHeight, setTopMainHeight] = useState(0);
  const [bottomHeight, setBottomHeight] = useState(0);

  // گرفتن ارتفاع واقعی Top+Main و Bottom
  useEffect(() => {
    if (topMainRef.current) setTopMainHeight(topMainRef.current.offsetHeight);
    if (bottomRef.current) setBottomHeight(bottomRef.current.offsetHeight);
  }, []);

  // مدیریت اسکرول
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll.current && currentScroll > 80) {
        setHidden(true); // اسکرول پایین → Top+Main مخفی، Bottom بالا برود
      } else if (currentScroll < lastScroll.current) {
        setHidden(false); // اسکرول بالا → Top+Main نمایش، Bottom جای خودش
      }

      lastScroll.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full max-w-[1920px] mx-auto">
      {/* هدر ثابت */}
      <div className="fixed top-0 left-0 w-full z-50">      
        {/* Top + Main که حرکت می‌کند */}
        <div
          ref={topMainRef}
          style={{
            transform: hidden ? `translateY(-${topMainHeight}px)` : "translateY(0)",
            transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            background: "white",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            zIndex: 20,
          }}
        >
          <HeaderTop theme={htheme} />
          <HeaderMain />
        </div>

        {/* Bottom که جای Top+Main را می‌گیرد */}
        <div
          ref={bottomRef}
          style={{
            transform: hidden ? `translateY(-${topMainHeight}px)` : "translateY(0)",
            transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            background: "white",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            zIndex: 10,
          }}
        >
          <HeaderBottom themeb={hthemeb} />
        </div>
      </div>

      {/* Placeholder برای جبران ارتفاع کل هدر */}
      <div style={{ height: topMainHeight + bottomHeight }}></div>
    </div>
  );
}

export default Header;
