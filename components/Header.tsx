
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white/30 backdrop-blur-md shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-20">
          <h1 className="text-4xl font-bold text-pink-600 tracking-wider">
            Retro Glam Swap
          </h1>
        </div>
      </div>
    </header>
  );
};
