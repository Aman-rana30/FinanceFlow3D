# 3D Landing Page Examples

Quick examples to customize your 3D landing page.

## Example 1: Change 3D Element Colors

### Make coins purple instead of gold:

**File:** `client/components/landing/Hero3D.tsx`

```tsx
// Find the Coin component and change:
<meshStandardMaterial
  color="#a855f7"        // Purple (was #f59e0b)
  emissive="#a855f7"
  emissiveIntensity={0.3}
/>
```

### Make floating cards green:

```tsx
// Find the FinanceCard component and change:
<meshStandardMaterial
  color="#10b981"        // Green (was #6366f1)
  emissive="#059669"
  emissiveIntensity={0.3}
/>
```

## Example 2: Add More Floating Elements

### Add floating pyramids to hero:

**File:** `client/components/landing/Hero3D.tsx`

```tsx
// Add this new component:
function Pyramid({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <coneGeometry args={[0.6, 1.2, 4]} />
      <meshStandardMaterial
        color="#ec4899"
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

// Then in Scene3D, add:
<Pyramid position={[4, 2, -1]} />
<Pyramid position={[-4, -2, 1]} />
```

## Example 3: Slower Animations

### Make everything move slower:

**File:** Any 3D component with `useFrame`

```tsx
// Change from:
meshRef.current.rotation.y = state.clock.elapsedTime * 2;

// To:
meshRef.current.rotation.y = state.clock.elapsedTime * 0.5; // 4x slower
```

## Example 4: Add New Feature Card Type

### Add a 'star' icon type:

**File:** `client/components/landing/FeatureCard3D.tsx`

```tsx
// In Icon3D component, add new case:
{type === 'star' && (
  <>
    <mesh position={[0, 0, 0]}>
      <octahedronGeometry args={[0.8]} />
      <meshStandardMaterial 
        color="#fbbf24" 
        metalness={0.9} 
        roughness={0.1}
        emissive="#fbbf24"
        emissiveIntensity={0.5}
      />
    </mesh>
    {/* Add smaller orbiting spheres */}
    {[0, 1, 2, 3, 4].map((i) => {
      const angle = (i / 5) * Math.PI * 2;
      const radius = 1.2;
      return (
        <mesh key={i} position={[
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          0
        ]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
      );
    })}
  </>
)}
```

**Update the type definition:**

```tsx
export default function FeatureCard3D({
  type,
  // ... rest
}: {
  type: 'chart' | 'lock' | 'rocket' | 'star'; // Add 'star'
  // ... rest
})
```

**Use in Landing.tsx:**

```tsx
<FeatureCard3D
  type="star"
  title="Premium Features"
  description="Unlock exclusive features and insights"
/>
```

## Example 5: Disable 3D on Mobile

### Save performance on mobile devices:

**File:** `client/pages/Landing.tsx`

```tsx
// Add this at the top of the component:
const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  setIsMobile(window.innerWidth < 768);
  
  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };
  
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);

// Then wrap 3D components:
{!isMobile && (
  <Suspense fallback={<div className="absolute inset-0 -z-10 bg-gradient-to-b from-background to-background/80" />}>
    <Hero3D />
  </Suspense>
)}
```

## Example 6: Add Glow Effect

### Make elements glow more:

**Any 3D component:**

```tsx
<meshStandardMaterial
  color="#6366f1"
  metalness={0.8}
  roughness={0.2}
  emissive="#6366f1"
  emissiveIntensity={0.8}  // Increase this (was 0.2)
/>

// Add point lights near objects for more glow:
<pointLight 
  position={[x, y, z]} 
  intensity={2} 
  color="#6366f1" 
  distance={5}
/>
```

## Example 7: Add Particle Trail

### Create a particle trail effect:

**File:** `client/components/landing/Hero3D.tsx`

```tsx
function ParticleTrail() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 100;
  const positions = useMemo(() => new Float32Array(particleCount * 3), []);

  useFrame((state) => {
    if (pointsRef.current) {
      const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        // Create spiral effect
        const t = i / particleCount;
        const angle = t * Math.PI * 4 + state.clock.elapsedTime;
        posArray[i3] = Math.cos(angle) * 5 * t;
        posArray[i3 + 1] = t * 10 - 5;
        posArray[i3 + 2] = Math.sin(angle) * 5 * t;
      }
      
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#8b5cf6"
        transparent
        opacity={0.6}
      />
    </points>
  );
}

// Add to Scene3D:
<ParticleTrail />
```

## Example 8: Add Post-Processing Bloom

### Make elements glow beautifully:

**Install dependencies:**
```bash
npm install @react-three/postprocessing
```

**File:** `client/components/landing/Hero3D.tsx`

```tsx
import { EffectComposer, Bloom } from '@react-three/postprocessing';

// Wrap your scene:
export default function Hero3D() {
  return (
    <div className="absolute inset-0 -z-10 opacity-70">
      <Canvas>
        <Scene3D />
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.8}
            luminanceSmoothing={0.9}
            intensity={1.5}
            radius={0.8}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
```

## Example 9: Interactive Click Events

### Make 3D objects clickable:

```tsx
function ClickableCoin({ position }: { position: [number, number, number] }) {
  const [clicked, setClicked] = useState(false);

  return (
    <mesh 
      position={position}
      onClick={() => {
        setClicked(!clicked);
        console.log('Coin clicked!');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
      }}
      scale={clicked ? 1.5 : 1}
    >
      <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
      <meshStandardMaterial
        color={clicked ? '#10b981' : '#f59e0b'}
        metalness={1}
        roughness={0.1}
      />
    </mesh>
  );
}
```

## Example 10: Scroll-Based Animation

### Animate based on scroll:

**File:** `client/pages/Landing.tsx`

```tsx
import { lazy, Suspense, useState, useEffect } from 'react';

const ScrollAnimation3D = lazy(() => import('@/components/landing/ScrollAnimation3D'));

// In your component:
export default function Landing() {
  // ... existing code ...

  return (
    <div>
      {/* Add scroll animation */}
      <Suspense fallback={null}>
        <ScrollAnimation3D />
      </Suspense>
      
      {/* Rest of your content */}
    </div>
  );
}
```

## Tips

1. **Always test performance** - Use browser DevTools Performance tab
2. **Start simple** - Add one element at a time
3. **Use refs** - Store THREE objects in refs, not state
4. **Optimize geometry** - Lower segment counts for better FPS
5. **Lazy load** - Keep using React.lazy() for 3D components
6. **Mobile-first** - Test on mobile devices early
7. **Console logs** - Use to debug 3D object positions
8. **Browser support** - Test in Chrome, Firefox, Safari

## Need More Examples?

Check out:
- React Three Fiber examples: https://docs.pmnd.rs/react-three-fiber/getting-started/examples
- Three.js examples: https://threejs.org/examples/
- Drei helpers: https://github.com/pmnd-rs/drei#readme

Happy coding! 🚀

