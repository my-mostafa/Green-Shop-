const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  if (totalPages <= 1) return null;

  const createPageNumbers = () => {
    let pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, 4, "...", totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
      } else {
        pages = [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
      }
    }

    return pages;
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
  };

  return (
    <div className="flex justify-center items-center gap-3 mb-[80px] mt-5">
      {/* Previous Button */}
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`w-9 h-9 flex items-center  justify-center rounded-full text-base font-medium 
          ${currentPage === 1 
            ? "bg-gray-100 cursor-not-allowed" 
            : "bg-white border cursor-pointer border-gray-300 hover:bg-gray-100"}`}
      >
        {/* Left Arrow SVG */}
        <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.91699 1.16658L1.08366 6.99992L6.91699 12.8333" stroke={currentPage === 1 ? "#9CA3AF" : "#111827"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Page Numbers */}
      {createPageNumbers().map((p, index) =>
        p === "..." ? (
          <span
            key={`dots-${index}`}
            className="w-9 h-9 flex items-center justify-center text-gray-500 text-base font-medium"
          >
            ...
          </span>
        ) : (
          <button
            key={`page-${p}`}
            onClick={() => handlePageChange(p)}
            className={`w-9 h-9 flex cursor-pointer items-center justify-center rounded-full text-base font-medium 
              ${currentPage === p
                ? "bg-[#00B207] text-white"
                : "bg-white hover:bg-gray-100"}`}
          >
            {p}
          </button>
        )
      )}

      {/* Next Button */}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-9 h-9  flex items-center justify-center rounded-full text-base font-medium 
          ${currentPage === totalPages 
            ? "bg-gray-100 cursor-not-allowed" 
            : "bg-white border cursor-pointer border-gray-300 hover:bg-gray-100"}`}
      >
        {/* Right Arrow SVG */}
        <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.08301 1.16658L6.91634 6.99992L1.08301 12.8333" stroke={currentPage === totalPages ? "#9CA3AF" : "#111827"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
};

export default Pagination;
