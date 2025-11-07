import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Text, Float, MeshDistortMaterial } from '@react-three/drei';

// Animated currency symbol
function CurrencySymbol({ symbol, position, color }: { 
  symbol: string; 
  position: [number, number, number];
  color: string;
}) {
  const textRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = state.clock.elapsedTime;
      textRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={textRef} position={position}>
        <Text
          fontSize={1}
          color={color}
          anchorX="center"
          anchorY="middle"
          font="/fonts/Inter-Bold.woff"
        >
          {symbol}
        </Text>
      </mesh>
    </Float>
  );
}

// Animated financial symbols
function FinancialSymbols() {
  return (
    <>
      <CurrencySymbol symbol="₹" position={[-3, 1, 0]} color="#10b981" />
      <CurrencySymbol symbol="$" position={[3, -1, -2]} color="#3b82f6" />
      <CurrencySymbol symbol="€" position={[0, 2, -1]} color="#8b5cf6" />
      <CurrencySymbol symbol="£" position={[-2, -1, 1]} color="#ec4899" />
    </>
  );
}

// Orbiting particles
function OrbitingParticles() {
  const particlesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={particlesRef}>
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 4;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(i) * 2;

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial
              color={['#6366f1', '#8b5cf6', '#ec4899', '#10b981'][i % 4]}
              emissive={['#6366f1', '#8b5cf6', '#ec4899', '#10b981'][i % 4]}
              emissiveIntensity={0.5}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Pulsing sphere
function PulsingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <MeshDistortMaterial
        color="#6366f1"
        distort={0.3}
        speed={2}
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

// Main scene
function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />

      <PulsingSphere />
      <OrbitingParticles />
      <FinancialSymbols />
    </>
  );
}

// Compact floating elements for hero section
export default function FloatingElements3D({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`absolute inset-0 -z-10 ${compact ? 'opacity-40' : 'opacity-60'}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        dpr={[1, 2]}
        gl={{ 
          alpha: true, 
          antialias: true,
          powerPreference: compact ? 'low-power' : 'high-performance'
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

