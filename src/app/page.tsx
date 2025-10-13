'use client';

import { ThemeProvider, useTheme } from '../components/ThemeContext';
import ParticlesBackground from "@/components/ParticlesBackground";
import SkillsCloud3D from "@/components/SkillsCloud3D";
import Navbar from "../components/Navbar";

// Componente que usa el tema
const ThemedContent = () => {
  const { backgroundColor, textColor } = useTheme();

  return (
    <div style={{
      backgroundColor: backgroundColor,
      color: textColor,
      minHeight: '100vh',
      transition: 'all 0.3s ease'
    }}>
      <Navbar />
      
      <main className="pt-20 pb-10 px-4">
        <h1 
          className="gradient-text text-center mb-8 text-4xl font-bold"
          style={{ 
            background: `linear-gradient(45deg, #00f5ff, #ff00ff, #00ff9d)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Nube de Habilidades 3D
        </h1>
        
        <div className="flex justify-center">
          <SkillsCloud3D />
        </div>
      </main>
      
      <ParticlesBackground />
    </div>
  );
};

// Componente principal envuelto en el ThemeProvider
export default function Home() {
  return (
    <ThemeProvider>
      <ThemedContent />
    </ThemeProvider>
  );
}