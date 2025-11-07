import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// 3D Icon based on feature type
function Icon3D({ type, hover }: { type: 'chart' | 'lock' | 'rocket'; hover: boolean }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = hover 
        ? state.clock.elapsedTime * 2 
        : Math.sin(state.clock.elapsedTime) * 0.2;
      meshRef.current.rotation.x = hover 
        ? Math.sin(state.clock.elapsedTime * 3) * 0.3
        : 0;
      meshRef.current.scale.setScalar(hover ? 1.2 : 1);
    }
  });

  return (
    <group ref={meshRef}>
      {type === 'chart' && (
        <>
          {[0.6, 1.2, 0.9, 1.5].map((height, i) => (
            <mesh key={i} position={[-0.6 + i * 0.4, height / 2 - 0.5, 0]}>
              <boxGeometry args={[0.2, height, 0.2]} />
              <meshStandardMaterial color="#10b981" metalness={0.8} roughness={0.2} />
            </mesh>
          ))}
        </>
      )}
      
      {type === 'lock' && (
        <>
          <mesh position={[0, -0.3, 0]}>
            <boxGeometry args={[1, 0.8, 0.4]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <torusGeometry args={[0.4, 0.15, 8, 16, Math.PI]} /> {/* Reduced from 16,32 to 8,16 */}
            <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.1} />
          </mesh>
        </>
      )}
      
      {type === 'rocket' && (
        <>
          <mesh position={[0, 0.3, 0]} rotation={[0, 0, 0]}>
            <coneGeometry args={[0.4, 1.2, 16]} /> {/* Reduced from 32 to 16 */}
            <meshStandardMaterial color="#ec4899" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[-0.3, -0.3, 0]}>
            <coneGeometry args={[0.15, 0.4, 8]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0.3, -0.3, 0]}>
            <coneGeometry args={[0.15, 0.4, 8]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.5} />
          </mesh>
        </>
      )}
      
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 2]} intensity={1} />
      <pointLight position={[-2, -2, 2]} intensity={0.5} color="#8b5cf6" />
    </group>
  );
}

export default function FeatureCard3D({
  type,
  title,
  description,
  className = ''
}: {
  type: 'chart' | 'lock' | 'rocket';
  title: string;
  description: string;
  className?: string;
}) {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:bg-white/10 ${className}`}
    >
      {/* 3D Canvas */}
      <div className="h-32 mb-4 relative transition-transform duration-300">
        <Canvas
          camera={{ position: [0, 0, 4], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: false, stencil: false }}
          frameloop="always" // Changed from "demand" for smoother animation
          performance={{ min: 0.5 }}
        >
          <Icon3D type={type} hover={hover} />
        </Canvas>
      </div>

      {/* Content */}
      <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-300 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">
        {description}
      </p>

      {/* Glow effect */}
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}

