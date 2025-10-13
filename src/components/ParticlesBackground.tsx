'use client';

import { useCallback, useEffect, useState } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import type { Container, Engine } from "tsparticles-engine";
import { useTheme } from './ThemeContext';

const ParticlesBackground = () => {
  const { particleColor, backgroundColor } = useTheme();
  const [particlesOptions, setParticlesOptions] = useState<any>(null);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(async (container: Container | undefined) => {
    // console.log(container);
  }, []);

  // Actualizar opciones cuando cambia el color
  useEffect(() => {
    const isLight = backgroundColor === '#ffffff' || 
                   backgroundColor === '#f8f9fa' ||
                   backgroundColor === '#e6f7ff';

    setParticlesOptions({
      background: {
        color: {
          value: "transparent",
        },
      },
      particles: {
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 800
          }
        },
        color: {
          value: isLight ? 
            ["#00f5ff", "#ff00ff", "#00ff9d", "#000000"] : // Colores más contrastantes para fondo claro
            ["#00f5ff", "#ff00ff", "#00ff9d", "#ffffff"]  // Colores originales para fondo oscuro
        },
        shape: {
          type: "circle",
          stroke: {
            width: 0,
            color: "#000000"
          }
        },
        opacity: {
          value: isLight ? 0.8 : 0.5, // Más opacidad en fondos claros
          random: true,
          anim: {
            enable: true,
            speed: 1,
            opacity_min: isLight ? 0.3 : 0.1,
            sync: false
          }
        },
        size: {
          value: isLight ? 4 : 3, // Partículas más grandes en fondos claros
          random: true,
          anim: {
            enable: true,
            speed: 2,
            size_min: 0.1,
            sync: false
          }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: particleColor, // Usar color del tema
          opacity: isLight ? 0.6 : 0.4, // Líneas más visibles en fondos claros
          width: 1
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: {
            enable: false,
            rotateX: 600,
            rotateY: 1200
          }
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "grab"
          },
          onclick: {
            enable: true,
            mode: "push"
          },
          resize: true
        },
        modes: {
          grab: {
            distance: 140,
            line_linked: {
              opacity: 1
            }
          },
          bubble: {
            distance: 400,
            size: 40,
            duration: 2,
            opacity: 8,
            speed: 3
          },
          repulse: {
            distance: 200,
            duration: 0.4
          },
          push: {
            particles_nb: 4
          },
          remove: {
            particles_nb: 2
          }
        }
      },
      retina_detect: true
    });
  }, [particleColor, backgroundColor]);

  if (!particlesOptions) return null;

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      loaded={particlesLoaded}
      options={particlesOptions}
      className="absolute w-full h-full z-1"
    />
  );
};

export default ParticlesBackground;