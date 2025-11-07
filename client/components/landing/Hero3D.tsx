import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

// Floating financial card
function FinanceCard({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <boxGeometry args={[2, 1.3, 0.1]} />
        <meshStandardMaterial
          color="#6366f1"
          metalness={0.8}
          roughness={0.2}
          emissive="#4f46e5"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// Animated coin
function Coin({ position, delay = 0 }: { position: [number, number, number]; delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 2 + delay;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + delay) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
      <meshStandardMaterial
        color="#f59e0b"
        metalness={1}
        roughness={0.1}
        emissive="#f59e0b"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

// Animated chart bars
function ChartBars({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const bars = useMemo(() => [
    { height: 1.5, x: -0.8, color: '#10b981' },
    { height: 2.2, x: -0.3, color: '#3b82f6' },
    { height: 1.8, x: 0.2, color: '#8b5cf6' },
    { height: 2.5, x: 0.7, color: '#ec4899' },
  ], []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.6) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {bars.map((bar, i) => (
        <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.2} floatIntensity={0.3}>
          <mesh position={[bar.x, bar.height / 2, 0]}>
            <boxGeometry args={[0.3, bar.height, 0.3]} />
            <meshStandardMaterial
              color={bar.color}
              metalness={0.5}
              roughness={0.3}
              emissive={bar.color}
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

// Animated particles
function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(100 * 3); // Reduced from 200 to 100
    for (let i = 0; i < 100; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#8b5cf6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Distorted sphere background
function BackgroundSphere() {
  return (
    <Sphere args={[8, 32, 32]} position={[0, 0, -5]}> {/* Reduced from 64 to 32 segments */}
      <MeshDistortMaterial
        color="#6366f1"
        attach="material"
        distort={0.3} // Reduced distortion intensity
        speed={1.5} // Reduced speed
        roughness={0.2}
        metalness={0.8}
        transparent
        opacity={0.15}
      />
    </Sphere>
  );
}

// Interactive mouse follower
function MouseFollower() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.x = state.mouse.x * 3;
      meshRef.current.position.y = state.mouse.y * 2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 2]}>
      <sphereGeometry args={[0.3, 16, 16]} /> {/* Reduced from 32 to 16 segments */}
      <meshStandardMaterial
        color="#a855f7"
        emissive="#a855f7"
        emissiveIntensity={0.5}
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

// Main 3D Scene
function Scene3D() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#3b82f6" />

      {/* Environment for reflections */}
      <Environment preset="city" />

      {/* 3D Elements */}
      <BackgroundSphere />
      <Particles />
      
      {/* Finance elements */}
      <FinanceCard position={[-4, 2, 0]} rotation={[0.1, 0.3, -0.1]} />
      <FinanceCard position={[4, -1, -2]} rotation={[-0.1, -0.3, 0.1]} />
      
      <Coin position={[-3, -2, 1]} delay={0} />
      <Coin position={[3, 2, 0]} delay={1} />
      <Coin position={[0, 3, -1]} delay={2} />
      
      <ChartBars position={[5, 1, 1]} />
      <ChartBars position={[-5, -1, -1]} />

      <MouseFollower />
    </>
  );
}

// Canvas wrapper component
export default function Hero3D() {
  return (
    <div className="absolute inset-0 -z-10 opacity-70 transition-opacity duration-500">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ 
          antialias: false, // Disable antialiasing for better performance
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true
        }}
        frameloop="always" // Changed from "demand" to "always" for smoother animation
        performance={{ min: 0.5 }}
      >
        <Scene3D />
      </Canvas>
    </div>
  );
}

