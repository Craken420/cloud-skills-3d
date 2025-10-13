'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeContextType = {
  backgroundColor: string;
  textColor: string;
  particleColor: string;
  sphereColor: string;
  setBackgroundColor: (color: string) => void;
  availableThemes: { name: string; background: string }[];
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const defaultThemes = [
  { name: 'Oscuro', background: '#000000' },
  { name: 'Claro', background: '#ffffff' },
  { name: 'Azul Profundo', background: '#0a192f' },
  { name: 'Verde Oscuro', background: '#001f3f' },
  { name: 'Púrpura', background: '#1a1a2e' },
  { name: 'Rojo Oscuro', background: '#2d0000' },
  { name: 'Gris', background: '#1a1a1a' },
  { name: 'Azul Claro', background: '#e6f7ff' },
  { name: 'Blanco Roto', background: '#f8f9fa' }
];

// Función para detectar si un color es claro
const isLightColor = (color: string): boolean => {
  // Convertir hex a RGB
  let r = 0, g = 0, b = 0;
  
  if (color.startsWith('#')) {
    const hex = color.replace('#', '');
    r = parseInt(hex.substr(0, 2), 16);
    g = parseInt(hex.substr(2, 2), 16);
    b = parseInt(hex.substr(4, 2), 16);
  } else if (color.startsWith('rgb')) {
    const matches = color.match(/(\d+)/g);
    if (matches) {
      r = parseInt(matches[0]);
      g = parseInt(matches[1]);
      b = parseInt(matches[2]);
    }
  }
  
  // Calcular luminosidad
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5;
};

// Función para obtener colores opuestos
const getOppositeColors = (backgroundColor: string) => {
  const isLight = isLightColor(backgroundColor);
  
  if (isLight) {
    // Fondo claro -> usar colores oscuros/neon
    return {
      textColor: '#000000',
      particleColor: '#000000',
      sphereColor: '#000000',
      accentColors: ['#00f5ff', '#ff00ff', '#00ff9d', '#000000'] // Colores neon para contraste
    };
  } else {
    // Fondo oscuro -> usar colores claros/neon
    return {
      textColor: '#ffffff',
      particleColor: '#ffffff',
      sphereColor: '#ffffff',
      accentColors: ['#00f5ff', '#ff00ff', '#00ff9d', '#ffffff'] // Colores neon para contraste
    };
  }
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [backgroundColor, setBackgroundColor] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('backgroundColor');
      return saved || '#000000';
    }
    return '#000000';
  });

  const [themeState, setThemeState] = useState(() => {
    const oppositeColors = getOppositeColors(backgroundColor);
    return {
      textColor: oppositeColors.textColor,
      particleColor: oppositeColors.particleColor,
      sphereColor: oppositeColors.sphereColor,
      accentColors: oppositeColors.accentColors
    };
  });

  // Actualizar todos los colores cuando cambia el fondo
  useEffect(() => {
    const oppositeColors = getOppositeColors(backgroundColor);
    
    setThemeState({
      textColor: oppositeColors.textColor,
      particleColor: oppositeColors.particleColor,
      sphereColor: oppositeColors.sphereColor,
      accentColors: oppositeColors.accentColors
    });
    
    // Guardar en localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('backgroundColor', backgroundColor);
    }

    // Aplicar al body
    document.body.style.backgroundColor = backgroundColor;
    document.body.style.color = oppositeColors.textColor;
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
  }, [backgroundColor]);

  return (
    <ThemeContext.Provider value={{
      backgroundColor,
      textColor: themeState.textColor,
      particleColor: themeState.particleColor,
      sphereColor: themeState.sphereColor,
      setBackgroundColor,
      availableThemes: defaultThemes
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}