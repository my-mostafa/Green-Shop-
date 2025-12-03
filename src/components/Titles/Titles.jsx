
const Titles = ({prop}) => {
    return (
      <div className="flex items-center justify-between w-full max-w-[1320px] mx-auto my-5 gap-5">
        <h2 className="text-3xl font-poppins font-semibold text-gray-900 ms-2">{prop}</h2>
        <button className="text-green-600 font-poppins font-medium text-lg hover:text-gray-900 transition-colors">
          View All
          <svg className="inline ms-3 font-poppins font-medium" width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 7.00049H1" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M9.94995 0.975464L16 6.99946L9.94995 13.0245" stroke="#00B307" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  
        </button>
      </div>
    );
  };
  
  export default Titles;