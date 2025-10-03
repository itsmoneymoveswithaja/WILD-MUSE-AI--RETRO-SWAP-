
import React from 'react';

interface OutfitDisplayProps {
  outfits: string[];
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);


export const OutfitDisplay: React.FC<OutfitDisplayProps> = ({ outfits }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {outfits.map((outfitSrc, index) => (
        <div key={index} className="relative group bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
          <img 
            src={outfitSrc} 
            alt={`Generated Outfit ${index + 1}`} 
            className="w-full h-auto object-cover aspect-square" 
          />
           <a
            href={outfitSrc}
            download={`retro-glam-outfit-${index + 1}.png`}
            className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-400"
            aria-label={`Download outfit ${index + 1}`}
          >
            <DownloadIcon />
          </a>
        </div>
      ))}
    </div>
  );
};
