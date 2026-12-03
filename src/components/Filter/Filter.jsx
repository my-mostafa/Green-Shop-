// Filter.js
// Filter.js
import { useRef, useEffect, useState, useContext } from "react";
import { FilterContext } from "../Context/FilterContext";

const Filter = ({ font = "font-sans", placeholder = "Select an option", options = [], filterId }) => {
  const { activeFilters, addFilter } = useContext(FilterContext);
  const ref = useRef(null);
  const selectedOption = activeFilters.find((f) => f.id === filterId)?.value || null;
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option) => {
    addFilter(filterId, option);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    // pointerdown هم موس و هم لمس را پوشش می‌دهد
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className={`relative w-full lg:w-44 ${font}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex cursor-pointer items-center justify-between gap-2 w-full px-3 py-2.5 lg:py-2 text-start text-sm text-gray-700 bg-white border border-gray-300 rounded"
      >
        <span className="truncate">{selectedOption || placeholder}</span>
        <svg
          className={`w-4 h-4 shrink-0 text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-20 w-full min-w-max mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
          <ul role="listbox" className="py-1 overflow-auto text-sm max-h-56">
            {options.map((option) => (
              <li
                key={option}
                role="option"
                aria-selected={selectedOption === option}
                onClick={() => handleSelect(option)}
                className={`px-3 py-2.5 lg:py-2 cursor-pointer hover:bg-blue-50 ${
                  selectedOption === option ? "bg-blue-100 text-blue-700" : "text-gray-700"
                }`}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Filter;



// // Filter.js
// import { useRef, useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { addFilter } from "../../redux/filtersSlice";

// const Filter = ({ font = "font-sans", placeholder = "Select an option", options = [], filterId }) => {
//   const dispatch = useDispatch();
//   const activeFilters = useSelector(state => state.filters.activeFilters);
//   const selectedOption = activeFilters.find(f => f.id === filterId)?.value || null;
//   const [isOpen, setIsOpen] = useState(false);
//   const ref = useRef(null);

//   const handleSelect = (option) => {
//     dispatch(addFilter({ id: filterId, value: option }));
//     setIsOpen(false);
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (ref.current && !ref.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div ref={ref} className={`relative w-40 ${font}`}>
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="flex cursor-pointer items-center justify-between w-full px-3 py-2 text-right text-sm text-gray-700 bg-white border border-gray-300 rounded"
//       >
//         {selectedOption || placeholder}
//         <svg
//           className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? "transform rotate-180" : ""}`}
//           fill="none" stroke="currentColor" viewBox="0 0 24 24"
//         >
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </svg>
//       </button>

//       {isOpen && (
//         <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
//           <ul className="py-1 overflow-auto text-sm max-h-48">
//             {options.map((option, index) => (
//               <li
//                 key={index}
//                 onClick={() => handleSelect(option)}
//                 onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ebf8ff")}
//                 onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "")}
//                 className={`px-3 py-2 cursor-pointer hover:bg-blue-50 ${
//                   selectedOption === option ? "bg-blue-100 text-blue-700" : "text-gray-700"
//                 }`}
//               >
//                 {option}
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Filter;