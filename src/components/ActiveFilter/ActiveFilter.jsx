import React, { useState } from 'react';

const ActiveFilter = () => {
  // این آرایه فیلترهای فعال شماست. می‌توانید آن را از prop یا context دریافت کنید.
  const [filters, setFilters] = useState([
    { id: 'category', value: 'Wing Chair' },
    { id: 'price', value: 'Min $300 - Max 500' },
  ]);

  const handleRemoveFilter = (id) => {
    setFilters(filters.filter(filter => filter.id !== id));
  };

  return (
    <div className="border-y border-y-gray-200 py-4 my-6">
    <div className="flex justify-between items-center max-w-[1285px] mx-auto gap-4 flex-wrap">
      
      {/* بخش فیلترها */}
      <div className="flex items-center gap-2 flex-shrink">
        <span className="font-normal text-[14px] text-gray-500">Active Filters:</span>
        {filters.map((filter) => (
          <FilterTag
            key={filter.id}
            value={filter.value}
            onRemove={() => handleRemoveFilter(filter.id)}
          />
        ))}
      </div>
  
      {/* بخش تعداد نتایج */}
      <div className='text-[14px] font-medium whitespace-nowrap'>
        2,547 <span className='font-normal text-gray-500'>Results found.</span>
      </div>
  
    </div>
  </div>
  
  );
};

// کامپوننت جداگانه برای هر تگ فیلتر
const FilterTag = ({ value, onRemove }) => {
  return (
    <div className="flex items-center text-gray-900 text-sm font-medium">
      <span>{value}</span>
      <button
        onClick={onRemove}
        className="ml-2 -mr-1 text-[#9A9CAA] "
        aria-label={`Remove ${value} filter`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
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