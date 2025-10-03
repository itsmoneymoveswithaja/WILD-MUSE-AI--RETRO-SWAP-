
import React from 'react';
import type { Theme } from '../types';

interface ThemeSelectorProps {
  themes: Theme[];
  selectedTheme: Theme;
  onSelectTheme: (theme: Theme) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ themes, selectedTheme, onSelectTheme }) => {
  return (
    <div className="space-y-3">
      {themes.map((theme) => (
        <div
          key={theme.name}
          onClick={() => onSelectTheme(theme)}
          className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ease-in-out transform hover:-translate-y-1 ${
            selectedTheme.name === theme.name 
              ? `${theme.bgColor} ${theme.textColor} shadow-lg ring-4 ring-offset-2 ring-pink-400` 
              : 'bg-white hover:bg-gray-50 shadow'
          }`}
        >
          <h3 className="font-bold text-lg">{theme.name}</h3>
          <p className={`text-sm ${selectedTheme.name === theme.name ? 'opacity-90' : 'text-gray-500'}`}>{theme.description}</p>
        </div>
      ))}
    </div>
  );
};
