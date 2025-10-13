'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from './ThemeContext';

const SkillsCloud3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const skillGroupRef = useRef<THREE.Group | null>(null);
  const sphereRef = useRef<THREE.Mesh | null>(null);
  const spritesRef = useRef<THREE.Sprite[]>([]);
  const animationRef = useRef<number>(0);
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });

  const { backgroundColor, sphereColor, textColor } = useTheme();

  // Función para actualizar los colores de la escena
  const updateSceneColors = () => {
    if (!sceneRef.current || !sphereRef.current || spritesRef.current.length === 0) return;

    // Actualizar color de la esfera
    if (sphereRef.current) {
      const sphereMaterial = sphereRef.current.material as THREE.MeshBasicMaterial;
      sphereMaterial.color = new THREE.Color(sphereColor);
      sphereMaterial.needsUpdate = true;
    }

    // Actualizar colores de los sprites (letras)
    spritesRef.current.forEach((sprite, index) => {
      const material = sprite.material as THREE.SpriteMaterial;
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = 256;
      canvas.height = 128;
      
      // Dibujar texto con el color contrastante
      ctx.fillStyle = 'rgba(0, 0, 0, 0)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.font = 'bold 24px Inter, sans-serif';
      
      // Usar colores de acento rotativos basados en el tema
      const accentColors = ['#00f5ff', '#ff00ff', '#00ff9d', sphereColor];
      const colorIndex = index % accentColors.length;
      ctx.fillStyle = accentColors[colorIndex];
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sprite.userData.skill, canvas.width / 2, canvas.height / 2);
      
      // Actualizar textura
      if (material.map) material.map.dispose();
      
      const texture = new THREE.Texture(canvas);
      texture.needsUpdate = true;
      material.map = texture;
      material.needsUpdate = true;
    });

    // Forzar re-render
    if (rendererRef.current && sceneRef.current && cameraRef.current) {
      rendererRef.current.render(sceneRef.current, cameraRef.current);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Initialize scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Initialize camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 400;
    cameraRef.current = camera;

    // Initialize renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Skills data
    const skills = [
      "AWS", "Python", "FastAPI", "Node.js", ".NET", "Vue.js", 
      "React", "Angular", "SQL Server", "PostgreSQL", "MongoDB",
      "Serverless", "Docker", "CI/CD", "Microservicios", "Clean Architecture"
    ];

    // Create sphere con color basado en el tema
    const sphereGeometry = new THREE.SphereGeometry(280, 20, 20);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color(sphereColor),
      wireframe: true,
      transparent: true,
      opacity: 0.1
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);
    sphereRef.current = sphere;

    // Create skill group
    const skillGroup = new THREE.Group();
    scene.add(skillGroup);
    skillGroupRef.current = skillGroup;

    // Reset array de sprites
    spritesRef.current = [];

    // Create sprites for each skill con colores basados en el tema
    skills.forEach((skill, i) => {
      const phi = Math.acos(-1 + (2 * i) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      
      // Create canvas for text
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      canvas.width = 256;
      canvas.height = 128;
      
      // Draw text on canvas con colores del tema
      ctx.fillStyle = 'rgba(0, 0, 0, 0)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.font = 'bold 24px Inter, sans-serif';
      
      // Usar colores de acento rotativos
      const accentColors = ['#00f5ff', '#ff00ff', '#00ff9d', sphereColor];
      const colorIndex = i % accentColors.length;
      ctx.fillStyle = accentColors[colorIndex];
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(skill, canvas.width / 2, canvas.height / 2);
      
      // Create texture from canvas
      const texture = new THREE.Texture(canvas);
      texture.needsUpdate = true;
      
      const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true
      });
      
      const sprite = new THREE.Sprite(material);
      
      // Position on sphere
      const x = 260 * Math.sin(phi) * Math.cos(theta);
      const y = 260 * Math.sin(phi) * Math.sin(theta);
      const z = 260 * Math.cos(phi);
      
      sprite.position.set(x, y, z);
      sprite.scale.set(100, 50, 1);
      
      // Store the skill name for potential interaction
      sprite.userData = { skill: skill };
      
      skillGroup.add(sprite);
      spritesRef.current.push(sprite);
    });

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    // Animation function
    const animate = () => {
      if (skillGroupRef.current) {
        skillGroupRef.current.rotation.y += 0.002;
        skillGroupRef.current.rotation.z += 0.0005;
      }
      
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    // Start animation
    animate();

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      
      cameraRef.current.aspect = newWidth / newHeight;
      cameraRef.current.updateProjectionMatrix();
      
      rendererRef.current.setSize(newWidth, newHeight);
    };
    
    window.addEventListener('resize', handleResize);

    // Mouse interaction
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingRef.current && skillGroupRef.current) {
        const deltaMove = {
          x: e.clientX - previousMousePositionRef.current.x,
          y: e.clientY - previousMousePositionRef.current.y
        };
        
        skillGroupRef.current.rotation.y += deltaMove.x * 0.01;
        skillGroupRef.current.rotation.x += deltaMove.y * 0.01;
      }
      
      previousMousePositionRef.current = {
        x: e.clientX,
        y: e.clientY
      };
    };
    
    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };
    
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    // Touch events for mobile
    const handleTouchStart = (e: TouchEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
      e.preventDefault();
    };
    
    const handleTouchMove = (e: TouchEvent) => {
      if (isDraggingRef.current && skillGroupRef.current) {
        const deltaMove = {
          x: e.touches[0].clientX - previousMousePositionRef.current.x,
          y: e.touches[0].clientY - previousMousePositionRef.current.y
        };
        
        skillGroupRef.current.rotation.y += deltaMove.x * 0.01;
        skillGroupRef.current.rotation.x += deltaMove.y * 0.01;
        
        previousMousePositionRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY
        };
      }
      e.preventDefault();
    };
    
    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };
    
    container.addEventListener('touchstart', handleTouchStart);
    container.addEventListener('touchmove', handleTouchMove);
    container.addEventListener('touchend', handleTouchEnd);

    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationRef.current);
      
      if (containerRef.current) {
        container.removeEventListener('mousedown', handleMouseDown);
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchmove', handleTouchMove);
        container.removeEventListener('touchend', handleTouchEnd);
      }
      
      document.removeEventListener('mouseup', handleMouseUp);
      
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      
      if (containerRef.current && rendererRef.current?.domElement) {
        containerRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, []);

  // useEffect para actualizar colores cuando cambia el tema
  useEffect(() => {
    updateSceneColors();
  }, [backgroundColor, sphereColor, textColor]);

  return (
    <div 
      ref={containerRef} 
      id="skills-cloud-container"
      className="relative h-[400px] w-[80%] max-w-[800px] overflow-hidden cursor-move rounded-xl z-10"
    />
  );
};

export default SkillsCloud3D;