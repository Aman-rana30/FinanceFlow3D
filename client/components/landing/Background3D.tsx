import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

// Floating geometric shapes
function FloatingShape({ 
  position, 
  geometry, 
  color 
}: { 
  position: [number, number, number];
  geometry: 'box' | 'sphere' | 'torus' | 'octahedron';
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      {geometry === 'box' && <boxGeometry args={[1, 1, 1]} />}
      {geometry === 'sphere' && <sphereGeometry args={[0.6, 16, 16]} />} {/* Reduced from 32 to 16 */}
      {geometry === 'torus' && <torusGeometry args={[0.5, 0.2, 8, 16]} />} {/* Reduced from 16,32 to 8,16 */}
      {geometry === 'octahedron' && <octahedronGeometry args={[0.7]} />}
      <meshStandardMaterial
        color={color}
        metalness={0.7}
        roughness={0.3}
        transparent
        opacity={0.4}
        wireframe={Math.random() > 0.5}
      />
    </mesh>
  );
}

// Grid lines
function GridLines() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.y = -3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      gridRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <gridHelper 
      ref={gridRef}
      args={[20, 20, '#6366f1', '#8b5cf6']} 
      position={[0, -3, 0]}
    />
  );
}

// Minimal scene for section backgrounds
function MinimalScene() {
  const shapes: Array<{ 
    position: [number, number, number]; 
    geometry: 'box' | 'sphere' | 'torus' | 'octahedron';
    color: string;
  }> = [
    { position: [-4, 2, -5], geometry: 'octahedron', color: '#6366f1' },
    { position: [4, -1, -3], geometry: 'torus', color: '#8b5cf6' },
    { position: [-3, -2, -4], geometry: 'sphere', color: '#3b82f6' },
    { position: [3, 3, -6], geometry: 'box', color: '#a855f7' },
    { position: [0, 0, -8], geometry: 'octahedron', color: '#ec4899' },
  ];

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#6366f1" />

      <GridLines />
      
      {shapes.map((shape, i) => (
        <FloatingShape
          key={i}
          position={shape.position}
          geometry={shape.geometry}
          color={shape.color}
        />
      ))}
    </>
  );
}

export default function Background3D() {
  return (
    <div className="absolute inset-0 -z-10 opacity-30 transition-opacity duration-500">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 1]}
        gl={{ 
          antialias: false,
          alpha: true,
          powerPreference: 'low-power',
          stencil: false
        }}
        frameloop="always" // Changed from "demand" for smoother animation
        performance={{ min: 0.5 }}
      >
        <MinimalScene />
      </Canvas>
    </div>
  );
}

