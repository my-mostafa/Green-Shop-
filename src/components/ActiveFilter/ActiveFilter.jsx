import React, { useContext } from "react";
import { FilterContext } from "../Context/FilterContext";

const ActiveFilter = () => {
  const { activeFilters, removeFilter } = useContext(FilterContext);

  const visibleFilters = activeFilters.filter((f) => f.id !== "show");

  return (
    <div className="border-y border-gray-200 py-3 sm:py-4 my-4 sm:my-6">
      <div
        className="
          flex flex-col gap-3
          md:flex-row md:items-center md:justify-between md:gap-4
          max-w-[1285px] mx-auto px-4 sm:px-6 xl:px-0
        "
      >
        {/* بخش فیلترها */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 min-w-0 md:flex-1">
          <span className="text-[13px] sm:text-[14px] text-gray-500 shrink-0">
            Active Filters:
          </span>

          {visibleFilters.map((filter) => (
            <FilterTag
              key={filter.id}
              value={filter.value}
              onRemove={() => removeFilter(filter.id)}
            />
          ))}
        </div>

        {/* بخش تعداد نتایج */}
        <div className="text-[13px] sm:text-[14px] font-medium whitespace-nowrap shrink-0">
          2,547{" "}
          <span className="font-normal text-gray-500">Results found.</span>
        </div>
      </div>
    </div>
  );
};

const FilterTag = ({ value, onRemove }) => {
  return (
    <div
      className="
        inline-flex items-center gap-1 max-w-full
        text-gray-900 text-[13px] sm:text-sm font-medium
        bg-gray-100 md:bg-transparent
        rounded-full md:rounded-none
        ps-3 pe-1.5 py-1 md:p-0
      "
    >
      <span className="truncate max-w-[180px] sm:max-w-[240px]">{value}</span>

      <button
        type="button"
        onClick={onRemove}
        className="
          flex items-center justify-center shrink-0
          h-6 w-6 md:h-4 md:w-4
          rounded-full text-[#9A9CAA]
          hover:text-gray-700 hover:bg-gray-200 md:hover:bg-transparent
          transition-colors cursor-pointer
        "
        aria-label={`Remove ${value} filter`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
};

export default ActiveFilter;