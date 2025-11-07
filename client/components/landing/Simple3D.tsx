import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

/**
 * SIMPLE 3D BACKGROUND
 * A lightweight, easy-to-customize 3D background
 * Perfect for beginners or low-end devices
 */

// Single animated shape
function AnimatedShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle rotation
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      
      // Gentle bobbing
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
      
      // Gentle scale pulse
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[2, 0.8, 8, 16]} /> {/* Reduced from 16,32 to 8,16 */}
      <meshStandardMaterial
        color="#6366f1"
        metalness={0.8}
        roughness={0.2}
        wireframe
      />
    </mesh>
  );
}

// Few floating particles
function SimpleParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Only 50 particles for performance
  const positions = new Float32Array(50 * 3);
  for (let i = 0; i < 50; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={50}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#8b5cf6"
        transparent
        opacity={0.4}
      />
    </points>
  );
}

// Minimal scene
function SimpleScene() {
  return (
    <>
      {/* Minimal lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#6366f1" />

      {/* Only two elements */}
      <AnimatedShape />
      <SimpleParticles />
    </>
  );
}

/**
 * Simple3D Component
 * Drop-in replacement for Hero3D with better performance
 */
export default function Simple3D() {
  return (
    <div className="absolute inset-0 -z-10 opacity-40">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1]} // Lower quality for performance
        gl={{ 
          antialias: false, // Disable for speed
          alpha: true,
          powerPreference: 'low-power', // Battery-friendly
          stencil: false
        }}
        frameloop="always"
        performance={{ min: 0.5 }}
      >
        <SimpleScene />
      </Canvas>
    </div>
  );
}

/**
 * ULTRA SIMPLE VERSION
 * Just one rotating shape, nothing else
 * Use this if even Simple3D is too heavy
 */
export function UltraSimple3D() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <div className="absolute inset-0 -z-10 opacity-30">
      <Canvas
        camera={{ position: [0, 0, 5] }}
        dpr={[1, 1]}
        gl={{ antialias: false, alpha: true, stencil: false }}
        frameloop="always"
        performance={{ min: 0.5 }}
      >
        <ambientLight intensity={0.5} />
        <mesh ref={meshRef}>
          <octahedronGeometry args={[2, 0]} />
          <meshBasicMaterial color="#6366f1" wireframe />
        </mesh>
      </Canvas>
    </div>
  );
}

/**
 * GRADIENT ONLY FALLBACK
 * No 3D at all, just a nice gradient
 * Use this for very old devices or as a complete fallback
 */
export function GradientFallback() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10" />
      <div className="absolute inset-0 opacity-[0.05]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="simple-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#simple-grid)" />
        </svg>
      </div>
    </div>
  );
}

/**
 * SMART 3D
 * Automatically chooses the right version based on device
 */
export function Smart3D() {
  // Detect device capabilities
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const isLowEnd = isMobile || !window.navigator.hardwareConcurrency || window.navigator.hardwareConcurrency < 4;

  if (isLowEnd) {
    return <UltraSimple3D />;
  }

  return <Simple3D />;
}

