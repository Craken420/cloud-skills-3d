'use client';

import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import type { Container, Engine } from "tsparticles-engine";

const ParticlesBackground = () => {
  // Inicializa el motor de partículas con todas las funcionalidades
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine);
  }, []);

  // Callback cuando ya se cargaron las partículas (sirve para debug si lo necesitas)
  const particlesLoaded = useCallback(async (container: Container | undefined) => {
    // console.log(container);
  }, []);

  return (
    <Particles
      id="tsparticles" // id del canvas
      init={particlesInit} // inicializador
      loaded={particlesLoaded} // callback cuando carga
      options={{
        // 🎨 Fondo
        background: {
          color: {
            value: "transparent", // color de fondo (puedes cambiar a negro, azul, etc.)
          },
        },
        // ⚛️ Configuración de partículas
        particles: {
          // 🔢 Cantidad de partículas
          number: {
            value: 80, // número de partículas
            density: {
              enable: true,
              value_area: 800 // área donde se distribuyen
            }
          },
          // 🎨 Colores de las partículas
          color: {
            value: ["#00f5ff", "#ff00ff", "#00ff9d"]
          },
          // ⚪ Forma de las partículas
          shape: {
            type: "circle", // circle, edge, triangle, polygon, star, image
            stroke: {
              width: 0,
              color: "#000000"
            }
          },
          // 🌫️ Opacidad
          opacity: {
            value: 0.5, // opacidad base
            random: true, // opacidad aleatoria
            anim: {
              enable: true,
              speed: 1, // velocidad de animación de opacidad
              opacity_min: 0.1, // mínimo
              sync: false
            }
          },
          // 🔘 Tamaño
          size: {
            value: 3, // tamaño base
            random: true,
            anim: {
              enable: true,
              speed: 2, // velocidad de cambio de tamaño
              size_min: 0.1,
              sync: false
            }
          },
          // 🔗 Líneas que conectan partículas
          line_linked: {
            enable: true, // activar/desactivar
            distance: 150, // distancia máxima para conectar
            color: "#00f5ff", // color de la línea
            opacity: 0.4,
            width: 1
          },
          // 🏃 Movimiento
          move: {
            enable: true, // activa movimiento
            speed: 1, // velocidad de las partículas
            direction: "none", // dirección (none, top, bottom, left, right, etc.)
            random: true, // movimiento aleatorio
            straight: false, // si true, se mueven en línea recta
            out_mode: "out", // qué pasa si salen del canvas (out, bounce, etc.)
            bounce: false,
            attract: {
              enable: false, // atracción entre partículas
              rotateX: 600,
              rotateY: 1200
            }
          }
        },
        // 🖱️ Interactividad (cuando pasas el mouse o das clic)
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: {
              enable: true,
              mode: "grab" // efectos: grab, bubble, repulse
            },
            onclick: {
              enable: true,
              mode: "push" // efectos: push, remove, bubble, repulse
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
              particles_nb: 4 // cuántas partículas agregar con clic
            },
            remove: {
              particles_nb: 2 // cuántas eliminar
            }
          }
        },
        retina_detect: true // adapta calidad a pantallas retina
      }}
      className="absolute w-full h-full z-1"
    />
  );
};

export default ParticlesBackground;
