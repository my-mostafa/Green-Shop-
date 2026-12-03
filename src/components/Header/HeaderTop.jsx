

// اگر دیدی لوکیشن رو تشخیص نمیده کد پایین رو فعال کن 


import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { createPortal } from "react-dom";
import { useSelector } from "react-redux";

const languages = [
  { code: "en", label: "English" },
  { code: "fa", label: "فارسی" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "ar", label: "العربية" },
  { code: "zh", label: "中文" },
];

const currencies = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "JPY", symbol: "¥", label: "Japanese Yen" },
  { code: "AUD", symbol: "A$", label: "Australian Dollar" },
  { code: "IRT", symbol: "تومان", label: "تومان" },
];

// ============================
// DropdownPortal
// ============================
const DropdownPortal = ({
  items,
  current,
  onChange,
  iconColor,
  isDark,
  className,
  displayKey = "label",
  buttonTextClass = "text-sm",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const buttonRef = useRef(null);

  // اصلاح موقعیت: جلوگیری از بیرون زدن از لبه‌های صفحه
  const updatePosition = () => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const menuMinWidth = 120; // هماهنگ با minWidth پایین
    let left = rect.left;

    // جلوگیری از بیرون زدگی از راست
    if (left + menuMinWidth > window.innerWidth) {
      left = window.innerWidth - menuMinWidth - 8;
    }
    // جلوگیری از بیرون زدگی از چپ
    if (left < 8) {
      left = 8;
    }

    setMenuStyle({
      position: "fixed",
      top: `${rect.bottom + 4}px`,
      left: `${left}px`,
      minWidth: `${menuMinWidth}px`,
      zIndex: 2147483647,
    });
  };

  useEffect(() => {
    if (isOpen) {
      updatePosition();
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
    }
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(e.target) &&
        !e.target.closest(`.${className}`)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, className]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnScroll = () => setIsOpen(false);
    window.addEventListener("scroll", closeOnScroll, true);
    return () => window.removeEventListener("scroll", closeOnScroll, true);
  }, [isOpen]);

  const currentItem = items.find((item) => item.code === current);
  const displayLabel = currentItem ? currentItem[displayKey] : current;

  const handleSelect = (code) => {
    onChange(code);
    setIsOpen(false);
  };

  const dropdownBg = isDark ? "bg-gray-800" : "bg-white";
  const textColor = isDark ? "text-white" : "text-gray-600";
  const borderColor = isDark ? "border-gray-600" : "border-gray-200";
  const hoverBg = isDark ? "hover:bg-gray-700" : "hover:bg-gray-50";

  const menuContent = isOpen && (
    <ul
      className={`${className} absolute py-1 ${dropdownBg} ${textColor} border ${borderColor} rounded-md shadow-lg`}
      style={menuStyle}
      data-mobile-safe-dropdown
    >
      {items.map((item) => (
        <li
          key={item.code}
          onClick={() => handleSelect(item.code)}
          className={`px-4 py-2 text-sm cursor-pointer whitespace-nowrap ${hoverBg} ${
            item.code === current ? "font-semibold" : ""
          }`}
        >
          {item[displayKey]}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative inline-block">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1 cursor-pointer bg-transparent p-0 m-0 border-none focus:outline-none"
        style={{ color: "inherit" }}
      >
        <span className={`whitespace-nowrap ${buttonTextClass}`}>{displayLabel}</span>
        <svg
          width="17"
          height="14"
          viewBox="0 0 17 14"
          fill="none"
          className={`mt-2 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          style={{ transformOrigin: "8.5px 3px" }}
        >
          <path d="M12 1.25L8.5 4.75L5 1.25" fill={iconColor} stroke={iconColor} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {menuContent && createPortal(menuContent, document.body)}
    </div>
  );
};

// ============================
// کامپوننت‌های اختصاصی
// ============================
const LanguageDropdown = (props) => (
  <DropdownPortal {...props} items={languages} className="lang-dropdown-menu" displayKey="label" />
);

const CurrencyDropdown = (props) => (
  <DropdownPortal {...props} items={currencies} className="currency-dropdown-menu" displayKey="code" />
);

// ============================
// HeaderTop
// ============================
const HeaderTop = ({ theme = "white" }) => {
  const [location, setLocation] = useState("Getting your location...");
  const { t, i18n } = useTranslation();
  const [currency, setCurrency] = useState("USD");

  const cartItems = useSelector(state => state.cart.items);
  const wishlistItems = useSelector(state => state.wishlist.items);
  const cartCount = cartItems.length;
  const wishlistCount = wishlistItems.length;

  const getPriceNumber = (price) => {
    if (typeof price === 'number') return price;
    if (typeof price === 'string') return parseFloat(price.replace(/[^0-9.]/g, '')) || 0;
    return 0;
  };
  const totalPrice = cartItems.reduce((sum, item) => {
    const price = getPriceNumber(item.price);
    return sum + price * item.quantity;
  }, 0);
  const formattedTotal = `$${totalPrice.toFixed(2)}`;

  useEffect(() => {
    const getLocation = async () => {
      try {
        const ipRes = await fetch("https://ipwho.is/");
        const ipData = await ipRes.json();
        if (ipData.success) setLocation(`${ipData.city}, ${ipData.country}`);
      } catch (err) { console.log(err); }
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`);
            const data = await res.json();
            const city = data.address.city || data.address.town || data.address.village || data.address.county || data.address.state || "";
            const country = data.address.country || "";
            if (city || country) setLocation(`${city}, ${country}`);
          } catch (err) { console.log(err); }
        },
        () => {},
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    };
    getLocation();
  }, []);

  const iconColor = theme === "dark" ? "#fff" : "#999999";
  const isDark = theme === "dark";
  const mobileIconColor = "#999999";
  const desktopBgClass = theme === "dark" ? "md:bg-black md:text-white" : "md:bg-white md:text-gray-600";

  return (
    <div className={`bg-white text-gray-600 ${desktopBgClass} border-b border-gray-200`}>
      <div className="w-full max-w-[1320px] mx-auto px-2 sm:px-4">
        {/* دسکتاپ */}
        <div className="hidden md:grid grid-cols-2 h-[42px]">
          <div className="py-2 flex items-center gap-1 pl-4">
            <svg width="17" height="20" viewBox="0 0 17 20" fill="none" className="flex-shrink-0">
              <path d="M16 8.36364C16 14.0909 8.5 19 8.5 19C8.5 19 1 14.0909 1 8.36364C1 6.41068 1.79018 4.53771 3.1967 3.15676C4.60322 1.77581 6.51088 1 8.5 1C10.4891 1 12.3968 1.77581 13.8033 3.15676C15.2098 4.53771 16 6.41068 16 8.36364Z" stroke={iconColor} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8.5 10.8182C9.88071 10.8182 11 9.71925 11 8.36364C11 7.00803 9.88071 5.90909 8.5 5.90909C7.11929 5.90909 6 7.00803 6 8.36364C6 9.71925 7.11929 10.8182 8.5 10.8182Z" stroke={iconColor} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-sm truncate">{t("storeLocation", { location })}</span>
          </div>
          <div className="py-2 flex items-center justify-end gap-2 lg:gap-4 pr-4">
            <LanguageDropdown current={i18n.language} onChange={(lng) => i18n.changeLanguage(lng)} iconColor={iconColor} isDark={isDark} />
            <CurrencyDropdown current={currency} onChange={setCurrency} iconColor={iconColor} isDark={isDark} />
            <svg className="mx-2 lg:mx-[20px]" width="1" height="16" viewBox="0 0 1 16" fill="none">
              <line x1="0.5" y1="0.5" x2="0.5" y2="15.5" stroke={iconColor} />
            </svg>
            <div className="flex items-center gap-1">
              <Link to="/sign-in" className="text-sm whitespace-nowrap">{t("signIn")}</Link>
              <svg width="5" height="15" viewBox="0 0 5 15" fill="none"><path d="M5.004 0.696L1.716 14.04H0.636L3.912 0.696H5.004Z" fill={iconColor} /></svg>
              <Link to="/create-account" className="text-sm whitespace-nowrap">{t("signUp")}</Link>
            </div>
          </div>
        </div>

        {/* موبایل – زبان و ارز با فونت کوچک */}
        <div className="md:hidden flex items-center justify-between h-[42px]">
          <div className="flex items-center max-[640px]:ms-1.5 gap-1 flex-1 min-w-0">
            <svg width="14" height="16" viewBox="0 0 17 20" fill="none" className="flex-shrink-0">
              <path d="M16 8.36364C16 14.0909 8.5 19 8.5 19C8.5 19 1 14.0909 1 8.36364C1 6.41068 1.79018 4.53771 3.1967 3.15676C4.60322 1.77581 6.51088 1 8.5 1C10.4891 1 12.3968 1.77581 13.8033 3.15676C15.2098 4.53771 16 6.41068 16 8.36364Z" stroke={mobileIconColor} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8.5 10.8182C9.88071 10.8182 11 9.71925 11 8.36364C11 7.00803 9.88071 5.90909 8.5 5.90909C7.11929 5.90909 6 7.00803 6 8.36364C6 9.71925 7.11929 10.8182 8.5 10.8182Z" stroke={mobileIconColor} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xs truncate">{location.length > 20 ? location.substring(0, 18) + "..." : location}</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageDropdown
              current={i18n.language}
              onChange={(lng) => i18n.changeLanguage(lng)}
              iconColor={mobileIconColor}
              isDark={false}
              buttonTextClass="text-xs"
            />
            <CurrencyDropdown
              current={currency}
              onChange={setCurrency}
              iconColor={mobileIconColor}
              isDark={false}
              buttonTextClass="text-xs"
            />
            <div className="relative me-2">
  <Link to="/Wishlist">
    <svg 
      className="w-[22px] h-[18px] md:w-[27px] md:h-[23px]"
      viewBox="0 0 30 26" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14.9995 24.5722C-11.6667 9.83334 6.99999 -6.16666 14.9995 3.95075C23 -6.16666 41.6666 9.83334 14.9995 24.5722Z" stroke="#1A1A1A" strokeWidth="1.5"/>
    </svg>
  </Link>
  <span className="absolute -top-2 -right-1 bg-red-500 text-white text-[9px] md:text-[11px] font-bold px-1 md:px-1.5 py-0.5 rounded-full">
    {wishlistCount}
  </span>
</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;




