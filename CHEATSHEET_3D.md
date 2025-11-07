# 3D Landing Page - Quick Reference Cheat Sheet

## 🚀 Quick Start

```bash
# Already installed! Just run:
npm run dev
```

## 📦 Import Components

```tsx
import { Suspense, lazy } from 'react';

// Main components
const Hero3D = lazy(() => import("@/components/landing/Hero3D"));
const Background3D = lazy(() => import("@/components/landing/Background3D"));
const FeatureCard3D = lazy(() => import("@/components/landing/FeatureCard3D"));

// Alternatives
import Simple3D, { 
  UltraSimple3D, 
  Smart3D, 
  GradientFallback 
} from "@/components/landing/Simple3D";

// Utils
import { 
  useScrollPosition,
  ScrollTrigger3D 
} from "@/components/landing/ScrollAnimation3D";
```

## 🎨 Basic Usage

### Hero Background
```tsx
<Suspense fallback={<GradientFallback />}>
  <Hero3D />
</Suspense>
```

### Section Background
```tsx
<section className="relative">
  <Suspense fallback={null}>
    <Background3D />
  </Suspense>
  <div className="relative z-10">
    {/* Your content */}
  </div>
</section>
```

### Feature Card
```tsx
<FeatureCard3D
  type="chart" // 'chart' | 'lock' | 'rocket'
  title="Your Title"
  description="Your description"
/>
```

## 🎭 Component Variants

| Component | Use Case | Performance | Complexity |
|-----------|----------|-------------|------------|
| Hero3D | Full experience | Medium | High |
| Simple3D | Balanced | Good | Low |
| UltraSimple3D | Minimal | Excellent | Very Low |
| Smart3D | Auto-detect | Adaptive | Low |
| GradientFallback | No 3D | Perfect | None |

## 🎨 Change Colors

```tsx
<meshStandardMaterial
  color="#YOUR_COLOR"        // Base color
  metalness={0.8}            // 0-1, how metallic
  roughness={0.2}            // 0-1, surface roughness
  emissive="#YOUR_COLOR"     // Glow color
  emissiveIntensity={0.3}    // 0-1, glow strength
/>
```

### Color Palette
```tsx
Indigo:  #6366f1
Purple:  #8b5cf6
Pink:    #ec4899
Green:   #10b981
Amber:   #f59e0b
Blue:    #3b82f6
```

## ⚡ Animation Speed

```tsx
useFrame((state) => {
  mesh.rotation.y = state.clock.elapsedTime * SPEED;
});

// SPEED values:
0.1   // Very slow
0.5   // Slow
1.0   // Normal
2.0   // Fast
5.0   // Very fast
```

## 📐 Geometries

```tsx
// Box
<boxGeometry args={[width, height, depth]} />

// Sphere
<sphereGeometry args={[radius, segments, segments]} />

// Torus (donut)
<torusGeometry args={[radius, tube, segments, segments]} />

// Cone
<coneGeometry args={[radius, height, segments]} />

// Cylinder
<cylinderGeometry args={[topRadius, bottomRadius, height, segments]} />

// Octahedron (diamond)
<octahedronGeometry args={[radius]} />
```

## 💡 Lighting

```tsx
// Ambient (overall brightness)
<ambientLight intensity={0.5} />

// Point light (like a bulb)
<pointLight 
  position={[x, y, z]} 
  intensity={1} 
  color="#6366f1"
  distance={10}
/>

// Spot light (flashlight)
<spotLight 
  position={[10, 10, 10]} 
  angle={0.15} 
  intensity={1}
/>

// Directional (sun)
<directionalLight 
  position={[0, 10, 0]} 
  intensity={1}
/>
```

## 🎯 Positioning

```tsx
// X: left (-) / right (+)
// Y: down (-) / up (+)
// Z: back (-) / forward (+)

<mesh position={[x, y, z]}>
<mesh position={[2, 0, -1]}>   // 2 right, 0 center, 1 back
<mesh position={[-3, 4, 0]}>   // 3 left, 4 up, 0 center
```

## 🔄 Rotation

```tsx
// radians, not degrees!
mesh.rotation.x = Math.PI / 2;  // 90 degrees
mesh.rotation.y = Math.PI;      // 180 degrees
mesh.rotation.z = Math.PI * 2;  // 360 degrees

// Or use degrees:
mesh.rotation.y = THREE.MathUtils.degToRad(45);
```

## 📏 Scale

```tsx
// Uniform scale
mesh.scale.setScalar(2);    // 2x bigger
mesh.scale.setScalar(0.5);  // 2x smaller

// Individual axis
mesh.scale.set(2, 1, 1);    // 2x wider, same height/depth
```

## 🎬 Animation Patterns

### Rotation
```tsx
useFrame((state) => {
  mesh.rotation.y = state.clock.elapsedTime * 0.5;
});
```

### Bobbing
```tsx
useFrame((state) => {
  mesh.position.y = Math.sin(state.clock.elapsedTime) * 0.5;
});
```

### Pulsing
```tsx
useFrame((state) => {
  const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
  mesh.scale.setScalar(scale);
});
```

### Mouse Follow
```tsx
useFrame((state) => {
  mesh.position.x = state.mouse.x * 5;
  mesh.position.y = state.mouse.y * 5;
});
```

### Orbiting
```tsx
useFrame((state) => {
  const angle = state.clock.elapsedTime;
  mesh.position.x = Math.cos(angle) * 3;
  mesh.position.z = Math.sin(angle) * 3;
});
```

## 🎨 Material Types

```tsx
// Standard (PBR, realistic)
<meshStandardMaterial />

// Basic (no lighting, fast)
<meshBasicMaterial />

// Physical (most realistic)
<meshPhysicalMaterial />

// Toon (cartoon style)
<meshToonMaterial />

// Normal (shows geometry detail)
<meshNormalMaterial />
```

## 🔧 Canvas Options

```tsx
<Canvas
  camera={{ position: [0, 0, 10], fov: 75 }}
  dpr={[1, 2]}              // Pixel ratio [min, max]
  gl={{
    antialias: true,        // Smooth edges (slower)
    alpha: true,            // Transparent background
    powerPreference: 'high-performance' // or 'low-power'
  }}
  shadows                   // Enable shadows (slower)
>
```

## 📱 Responsive

```tsx
// Detect mobile
const isMobile = window.innerWidth < 768;

// Conditional rendering
{isMobile ? <Simple3D /> : <Hero3D />}

// Conditional props
<Canvas dpr={isMobile ? [0.5, 1] : [1, 2]}>
```

## 🎯 Performance Tips

```tsx
// ✅ DO
dpr={[1, 1.5]}              // Reasonable pixel ratio
antialias: false            // Faster
powerPreference: 'low-power' // Battery friendly
segments: 16                // Lower geometry detail

// ❌ DON'T
dpr={[2, 3]}                // Too high
antialias: true + shadows   // Too heavy together
segments: 64                // Too detailed
1000+ particles             // Too many
```

## 🐛 Quick Fixes

```tsx
// Nothing showing?
- Check camera position
- Add lights
- Check z-index

// Too slow?
- Reduce dpr
- Disable antialias
- Lower particle count
- Use Simple3D

// Wrong position?
- Adjust camera.position
- Adjust object position
- Check FOV

// Colors wrong?
- Increase emissiveIntensity
- Add more lights
- Check color values
```

## 📊 Performance Targets

| Metric | Target |
|--------|--------|
| FPS | > 30 |
| Load time | < 3s |
| Memory | < 200MB |
| GPU usage | < 50% |

## 🎓 Common Patterns

### Add New Shape
```tsx
<Float speed={2} rotationIntensity={0.5}>
  <mesh position={[0, 0, 0]}>
    <boxGeometry args={[1, 1, 1]} />
    <meshStandardMaterial color="#6366f1" />
  </mesh>
</Float>
```

### Interactive Object
```tsx
<mesh
  onClick={() => console.log('clicked')}
  onPointerOver={() => document.body.style.cursor = 'pointer'}
  onPointerOut={() => document.body.style.cursor = 'default'}
>
```

### Conditional Rendering
```tsx
{condition && <mesh>...</mesh>}
```

## 📚 File Locations

```
client/components/landing/
├── Hero3D.tsx              # Main 3D hero
├── Background3D.tsx        # Section backgrounds
├── FeatureCard3D.tsx       # 3D feature cards
├── Simple3D.tsx           # Lightweight versions
├── Performance3D.tsx       # Performance tools
├── ScrollAnimation3D.tsx   # Scroll effects
└── FloatingElements3D.tsx  # Extra elements

Documentation:
├── 3D_SUMMARY.md          # Overview
├── 3D_LANDING_PAGE_GUIDE.md # Complete guide
├── EXAMPLES_3D.md         # Code examples
├── TROUBLESHOOTING_3D.md  # Fix issues
├── BEFORE_AFTER_3D.md     # Comparison
└── CHEATSHEET_3D.md       # This file
```

## 🔗 Useful Hooks

```tsx
// Animation frame
useFrame((state) => {
  // Runs every frame
  // state.clock.elapsedTime
  // state.mouse.x, state.mouse.y
});

// Three.js access
const { gl, camera, scene } = useThree();

// Scroll position
const { scrollY, scrollProgress } = useScrollPosition();
```

## 🎯 Quick Recipes

### Glowing Orb
```tsx
<mesh>
  <sphereGeometry args={[1, 32, 32]} />
  <meshStandardMaterial
    color="#6366f1"
    emissive="#6366f1"
    emissiveIntensity={0.5}
  />
</mesh>
<pointLight position={[0, 0, 0]} intensity={2} color="#6366f1" />
```

### Spinning Coin
```tsx
<mesh rotation={[Math.PI / 2, 0, 0]}>
  <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
  <meshStandardMaterial color="#f59e0b" metalness={1} />
</mesh>
```

### Wireframe Shape
```tsx
<mesh>
  <octahedronGeometry args={[1]} />
  <meshBasicMaterial color="#6366f1" wireframe />
</mesh>
```

## 💡 Remember

1. Lower numbers = faster, higher numbers = prettier
2. Always use Suspense for lazy-loaded components
3. Start with Simple3D, upgrade to Hero3D
4. Test on mobile early
5. Provide fallbacks
6. Monitor FPS

---

**Keep this cheat sheet handy while customizing!** 📋✨

