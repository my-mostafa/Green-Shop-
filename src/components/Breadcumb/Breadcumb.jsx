import { Link, useParams } from "react-router-dom";
import { useContext } from "react";
import { FilterContext } from "../Context/FilterContext";

const Chevron = () => (
  <svg
    className="shrink-0 w-1.5 h-2.5 rtl:rotate-180"
    viewBox="0 0 6 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M1 0.916661L5.08333 4.99999L1 9.08333"
      stroke="#666666"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BackArrow = () => (
  <svg
    className="shrink-0 w-4 h-4 rtl:rotate-180"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M15 5L8 12L15 19"
      stroke="#666666"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Breadcumb = () => {
  const catpar = useParams();
  const context = useContext(FilterContext);
  const activeFilters = context?.activeFilters || [];

  const selectedCategory =
    catpar?.category ||
    activeFilters.find((f) => f.id === "category")?.value ||
    "All Categories";

  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full max-w-[1320px] mx-auto px-4 sm:px-5 lg:px-6"
    >
      {/* ---------- موبایل: فقط دکمه برگشت ---------- */}
      <div className="flex items-center justify-between gap-3 my-3 sm:hidden">
        <Link
          to="/"
          className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
        >
          <BackArrow />
          <span>Categories</span>
        </Link>

        <span
          className="min-w-0 truncate text-sm text-[#00B207]"
          title={selectedCategory}
          aria-current="page"
        >
          {selectedCategory}
        </span>
      </div>

      {/* ---------- تبلت و دسکتاپ: breadcrumb کامل ---------- */}
      <ol className="hidden sm:flex flex-wrap items-center gap-x-2 gap-y-1 my-4 lg:my-6">
        <li className="flex items-center">
          <Link to="/" aria-label="Home">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 10L12 3L20 10V20H15V16C15 15.2044 14.6839 14.4413 14.1213 13.8787C13.5587 13.3161 12.7956 13 12 13C11.2043 13 10.4413 13.3161 9.87868 13.8787C9.31607 14.4413 9 15.2044 9 16V20H4V10Z"
                stroke="#666666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </li>

        <li><Chevron /></li>

        <li>
          <Link
            to="/"
            className="text-base font-normal text-gray-600 hover:text-gray-900"
          >
            Categories
          </Link>
        </li>

        <li><Chevron /></li>

        <li className="min-w-0">
          <span
            className="block truncate max-w-[300px] lg:max-w-none text-base font-normal text-[#00B207]"
            title={selectedCategory}
            aria-current="page"
          >
            {selectedCategory}
          </span>
        </li>
      </ol>
    </nav>
  );
};

export default Breadcumb;