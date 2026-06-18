import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Global hook to track theme
const useTheme = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkTheme = document.documentElement.classList.contains('dark');
    setIsDark(isDarkTheme);

    const handleThemeChange = (e: any) => {
      setIsDark(e.detail.theme === 'dark');
    };

    window.addEventListener('theme-change', handleThemeChange);
    return () => window.removeEventListener('theme-change', handleThemeChange);
  }, []);

  return isDark;
};

// Global mouse hook to prevent pointer events on the canvas from blocking UI clicks
const useGlobalMouse = () => {
  const mouse = useRef(new THREE.Vector2(0, 0));
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1 to +1
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return mouse;
};

const Particles = ({ mouse, isDark }: { mouse: React.MutableRefObject<THREE.Vector2>, isDark: boolean }) => {
  const count = 1500; // Increased count for more particles
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null!);
  const smoothedMouse = useRef(new THREE.Vector2(0, 0));

  useFrame((state) => {
    // Smoothly interpolate the mouse movement
    smoothedMouse.current.lerp(mouse.current, 0.05);

    if (pointsRef.current) {
      // Base slow rotation + mouse interaction
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02 + smoothedMouse.current.x * 0.5;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01 - smoothedMouse.current.y * 0.5;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      {/* Bigger particles, slightly more opaque */}
      <pointsMaterial 
        size={0.25} 
        color={isDark ? '#38bdf8' : '#2563eb'} 
        sizeAttenuation 
        transparent 
        opacity={0.4} 
      />
    </points>
  );
};

export default function WebGlBackground() {
  const mouse = useGlobalMouse();
  const isDark = useTheme();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" style={{ backgroundColor: 'transparent' }}>
      <Canvas
        camera={{ position: [0, 2, 5], fov: 75 }}
        gl={{ 
          antialias: true, // Smooth particles now
          alpha: true, // Allow CSS background to show through
        }}
      >
        <Particles mouse={mouse} isDark={isDark} />
      </Canvas>
    </div>
  );
}
