import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

/**
 * Hook to track scroll position
 */
export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? currentScrollY / maxScroll : 0;
      
      setScrollY(currentScrollY);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollY, scrollProgress };
}

/**
 * Scroll-reactive 3D object
 */
function ScrollReactiveObject({ 
  scrollProgress 
}: { 
  scrollProgress: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      // Rotate based on scroll
      meshRef.current.rotation.y = scrollProgress * Math.PI * 2;
      meshRef.current.rotation.x = scrollProgress * Math.PI;
      
      // Move based on scroll
      meshRef.current.position.y = Math.sin(scrollProgress * Math.PI) * 2;
      meshRef.current.position.x = (scrollProgress - 0.5) * 4;
      
      // Scale based on scroll
      const scale = 0.5 + Math.sin(scrollProgress * Math.PI) * 0.5;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1]} />
        <meshStandardMaterial
          color="#6366f1"
          metalness={0.8}
          roughness={0.2}
          emissive="#6366f1"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

/**
 * Multiple scroll-reactive objects
 */
function ScrollScene({ scrollProgress }: { scrollProgress: number }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />

      <ScrollReactiveObject scrollProgress={scrollProgress} />
      
      {/* Add more objects at different scroll triggers */}
      {scrollProgress > 0.2 && (
        <mesh position={[-3, 0, -2]}>
          <torusGeometry args={[0.8, 0.3, 8, 16]} /> {/* Reduced from 16,32 to 8,16 */}
          <meshStandardMaterial
            color="#ec4899"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      )}
      
      {scrollProgress > 0.5 && (
        <mesh position={[3, 0, -2]}>
          <sphereGeometry args={[0.8, 16, 16]} /> {/* Reduced from 32 to 16 */}
          <meshStandardMaterial
            color="#10b981"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      )}
    </>
  );
}

/**
 * Main scroll animation component
 */
export default function ScrollAnimation3D() {
  const { scrollProgress } = useScrollPosition();

  return (
    <div className="fixed inset-0 -z-10 opacity-40 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 1]}
        gl={{ alpha: true, antialias: false, stencil: false }}
        frameloop="always"
        performance={{ min: 0.5 }}
      >
        <ScrollScene scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}

/**
 * Parallax 3D effect
 * Objects move at different speeds based on scroll
 */
export function Parallax3D({ 
  speed = 0.5, 
  children 
}: { 
  speed?: number; 
  children: React.ReactNode;
}) {
  const { scrollY } = useScrollPosition();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    setOffset(scrollY * speed);
  }, [scrollY, speed]);

  return (
    <div 
      style={{ 
        transform: `translateY(${offset}px)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </div>
  );
}

/**
 * Scroll trigger for 3D animations
 * Triggers animation when element enters viewport
 */
export function ScrollTrigger3D({ 
  children,
  threshold = 0.5,
  onEnter,
  onExit
}: { 
  children: React.ReactNode;
  threshold?: number;
  onEnter?: () => void;
  onExit?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);
        
        if (visible && onEnter) {
          onEnter();
        } else if (!visible && onExit) {
          onExit();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, onEnter, onExit]);

  return (
    <div ref={ref} data-visible={isVisible}>
      {children}
    </div>
  );
}

