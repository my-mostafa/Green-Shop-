// FilterContext.js
import React, { createContext, useState } from "react";

export const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  const [activeFilters, setActiveFilters] = useState([]);

  const addFilter = (id, value) => {
    setActiveFilters(prev => {
      const exist = prev.find(f => f.id === id);
      if (exist) {
        return prev.map(f => f.id === id ? { ...f, value } : f);
      } else {
        return [...prev, { id, value }];
      }
    });
  };

  const removeFilter = (id) => {
    setActiveFilters(prev => prev.filter(f => f.id !== id));
  };

  return (
    <FilterContext.Provider value={{ activeFilters, addFilter, removeFilter }}>
      {children}
    </FilterContext.Provider>
  );
};
