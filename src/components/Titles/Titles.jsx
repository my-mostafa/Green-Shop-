import { Link } from "react-router-dom";

const Titles = ({ prop, linkto = "/shop" }) => {
  return (
    <div className="flex items-center justify-between w-full max-w-[1320px] mx-auto my-5 gap-5 max-[1024px]:gap-4 max-[640px]:gap-3 max-[640px]:px-2">
      <h2 className="text-3xl font-poppins font-semibold text-gray-900 max-[1024px]:text-2xl max-[640px]:text-xl">
        {prop}
      </h2>
      <Link
        to={linkto}
        className="cursor-pointer text-green-600 font-poppins font-medium text-lg hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 max-[1024px]:text-base max-[640px]:text-sm"
      >
        View All
        <svg
          className="inline ms-3 font-poppins font-medium max-[1024px]:ms-2 max-[640px]:ms-1.5"
          width="17"
          height="14"
          viewBox="0 0 17 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 7.00049H1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.94995 0.975464L16 6.99946L9.94995 13.0245"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
    </div>
  );
};

export default Titles;