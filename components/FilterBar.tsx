import React from 'react';
import { DistrictFilter } from '../types';

interface FilterBarProps {
  currentFilter: string;
  onFilterChange: (district: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ currentFilter, onFilterChange }) => {
  const filters = Object.values(DistrictFilter);

  return (
    <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar">
      {filters.map((district) => (
        <button
          key={district}
          onClick={() => onFilterChange(district)}
          className={`
            whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all
            ${currentFilter === district 
              ? 'bg-coffee-800 text-white shadow-md' 
              : 'bg-white text-coffee-600 border border-coffee-200 hover:border-amber-500 hover:text-amber-700'
            }
          `}
        >
          {district}
        </button>
      ))}
    </div>
  );
};