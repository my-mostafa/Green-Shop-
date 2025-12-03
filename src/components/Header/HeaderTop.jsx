import { Link } from "react-router-dom";

const HeaderTop = ({ theme = "white" }) => {
  // کلاس پس‌زمینه + متن
  const bgClass =
    theme === "dark"
      ? "bg-black text-white"
      : "bg-white text-gray-600";
  const bgbord =
    theme === "dark"
      ? ""
      : "boderb";

  // رنگ آیکون‌ها
  const iconColor = theme === "black" ? "#fff" : "#999999";

  return (
    <div className={`${bgClass} ${bgbord}`}>
      <div className="h-[42px] w-full max-w-[1320px] mx-auto grid grid-cols-2">
        {/* باکس سمت چپ (موقعیت فروشگاه) */}
        <div className=" py-2 flex items-center gap-1 pl-4 ">
          <svg width="17" height="20" viewBox="0 0 17 20" fill="none">
            <path
              d="M16 8.36364C16 14.0909 8.5 19 8.5 19C8.5 19 1 14.0909 1 8.36364C1 6.41068 1.79018 4.53771 3.1967 3.15676C4.60322 1.77581 6.51088 1 8.5 1C10.4891 1 12.3968 1.77581 13.8033 3.15676C15.2098 4.53771 16 6.41068 16 8.36364Z"
              stroke={iconColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 10.8182C9.88071 10.8182 11 9.71925 11 8.36364C11 7.00803 9.88071 5.90909 8.5 5.90909C7.11929 5.90909 6 7.00803 6 8.36364C6 9.71925 7.11929 10.8182 8.5 10.8182Z"
              stroke={iconColor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-sm">
            Store Location: Lincoln- 344, Illinois, Chicago, USA
          </span>
        </div>

        {/* باکس سمت راست (منوی کاربر و ارز) */}
        <div className={`py-2 flex items-center justify-end gap-4 pr-4 ${bgClass}`}>
          <div className="flex items-center gap-1">
            <span className="text-sm">Eng</span>
            <svg className="mt-2.5 -ml-1 mr-2.5" width="17" height="14" viewBox="0 0 17 14" fill="none">
              <path
                d="M12 1.25L8.5 4.75L5 1.25"
                fill={iconColor}
                stroke={iconColor}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="text-sm">USD</span>
            <svg className="mt-2.5 -ml-1" width="17" height="14" viewBox="0 0 17 14" fill="none">
              <path
                d="M12 1.25L8.5 4.75L5 1.25"
                fill={iconColor}
                stroke={iconColor}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <svg className="mx-[20px]" width="1" height="16" viewBox="0 0 1 16" fill="none">
            <line x1="0.5" y1="0.5" x2="0.5" y2="15.5" stroke={iconColor} />
          </svg>

          <div className="flex items-center gap-1">
            <Link to="/sign-in" className="text-sm">Sign In</Link>
            <svg width="5" height="15" viewBox="0 0 5 15" fill="none">
              <path d="M5.004 0.696L1.716 14.04H0.636L3.912 0.696H5.004Z" fill={iconColor} />
            </svg>
            <Link to="/create-account" className="text-sm">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
