const CompanyLogo = () => {
  return (
    <div className="pt-[60px] pb-[60px] w-full max-w-[1320px] mx-auto overflow-hidden hidden min-[768px]:block">
      <div className="flex animate-marquee">
        {/* نسخه اول */}
        <div className="flex items-center justify-between w-full shrink-0 mr-4 md:mr-6 lg:mr-8">
         
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Mango */}
          <a href="https://www.mango.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/mango-1.png" alt="Mango" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Group */}
          <a href="https://www.group.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/Group.png" alt="Group" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Food */}
          <a href="https://www.food52.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/food.png" alt="Food52" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Bookoff */}
          <a href="https://www.bookoff.co.jp" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/bookoff-corporation-logo.png" alt="Bookoff" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Group 1 Automotive */}
          <a href="https://www.group1auto.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/Group-1.png" alt="Group 1 Automotive" className="cursor-pointer" />
          </a>
        </div>

        {/* نسخه دوم */}
        <div className="flex items-center justify-between w-full shrink-0 mr-4 md:mr-6 lg:mr-8">
         
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Mango */}
          <a href="https://www.mango.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/mango-1.png" alt="Mango" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Group */}
          <a href="https://www.group.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/Group.png" alt="Group" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Food */}
          <a href="https://www.food52.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/food.png" alt="Food52" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Bookoff */}
          <a href="https://www.bookoff.co.jp" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/bookoff-corporation-logo.png" alt="Bookoff" className="cursor-pointer" />
          </a>
          <img src="../../../public/images/Line 9.png" alt="separator" />

          {/* Group 1 Automotive */}
          <a href="https://www.group1auto.com" target="_blank" rel="noopener noreferrer">
            <img src="../../../public/images/Group-1.png" alt="Group 1 Automotive" className="cursor-pointer" />
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default CompanyLogo;