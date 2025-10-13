'use client';

import { useState } from 'react';
import { useTheme } from './ThemeContext';

const Navbar = () => {
  const { backgroundColor, textColor, setBackgroundColor, availableThemes } = useTheme();
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);

  return (
    <nav style={{
      backgroundColor: backgroundColor,
      color: textColor,
      borderBottom: `1px solid ${textColor}20`,
      transition: 'all 0.3s ease'
    }} className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-xl font-bold" style={{ 
          color: textColor,
          background: 'linear-gradient(45deg, #00f5ff, #ff00ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Mi Portfolio
        </div>
        
        <div className="relative">
          <button
            onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
            style={{
              backgroundColor: `${textColor}15`,
              color: textColor,
              border: `1px solid ${textColor}30`
            }}
            className="px-4 py-2 rounded-lg flex items-center space-x-2 transition-all hover:opacity-80"
          >
            <span>🎨</span>
            <span>Cambiar Fondo</span>
          </button>

          {isThemeMenuOpen && (
            <div
              style={{
                backgroundColor: backgroundColor,
                border: `1px solid ${textColor}30`,
                color: textColor
              }}
              className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-2 z-50"
            >
              {availableThemes.map((themeOption) => (
                <button
                  key={themeOption.name}
                  onClick={() => {
                    setBackgroundColor(themeOption.background);
                    setIsThemeMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-left hover:opacity-80 transition-all flex items-center space-x-2"
                  style={{
                    backgroundColor: themeOption.background === backgroundColor ? `${textColor}15` : 'transparent'
                  }}
                >
                  <div
                    className="w-4 h-4 rounded-full border"
                    style={{ 
                      backgroundColor: themeOption.background,
                      borderColor: textColor
                    }}
                  />
                  <span>{themeOption.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Overlay para cerrar el menú al hacer clic fuera */}
      {isThemeMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsThemeMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;