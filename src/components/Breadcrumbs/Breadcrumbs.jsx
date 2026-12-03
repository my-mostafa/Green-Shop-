
const Breadcrumbs = ({ items }) => {
  return (
    <div
      className="bg-cover bg-center py-8 w-[1920px] mx-auto"
      style={{ backgroundImage: `url('../../../public/images/Breadcrumbs1.png')` }}
    >
      <div className="w-full max-w-[1320px] mx-auto">
        <div className="flex gap-2 ms-5 my-6 items-center">
          {/* آیکون خانه */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 10L12 3L20 10V20H15V16C15 15.2044 14.6839 14.4413 14.1213 13.8787C13.5587 13.3161 12.7956 13 12 13C11.2043 13 10.4413 13.3161 9.87868 13.8787C9.31607 14.4413 9 15.2044 9 16V20H4V10Z"
              stroke="#9CA3AF"  // gray-400
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* نمایش آیتم‌ها */}
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <div className="flex items-center gap-2" key={index}>
                {/* فلش */}
                <svg
                  className="mt-0.5"
                  width="6"
                  height="10"
                  viewBox="0 0 6 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 0.916661L5.08333 4.99999L1 9.08333"
                    stroke="#9CA3AF" // gray-400
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span
                  className={`font-normal text-[16px] ${
                    isLast ? "text-[#00B207]" : "text-gray-400"
                  }`}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Breadcrumbs;
