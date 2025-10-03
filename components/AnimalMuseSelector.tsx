import React from 'react';

interface AnimalMuseSelectorProps {
  muses: string[];
  selectedMuse: string | null;
  onSelectMuse: (muse: string | null) => void;
}

export const AnimalMuseSelector: React.FC<AnimalMuseSelectorProps> = ({ muses, selectedMuse, onSelectMuse }) => {
  const handleSelect = (muse: string) => {
    if (selectedMuse === muse) {
      onSelectMuse(null); // Deselect if clicked again
    } else {
      onSelectMuse(muse);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {muses.map((muse) => (
        <button
          key={muse}
          onClick={() => handleSelect(muse)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ease-in-out border-2
            ${
              selectedMuse === muse
                ? 'bg-pink-500 border-pink-500 text-white shadow-md transform scale-105'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-pink-100 hover:border-pink-300'
            }
          `}
        >
          {muse}
        </button>
      ))}
    </div>
  );
};