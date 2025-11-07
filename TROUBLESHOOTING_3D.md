# 3D Landing Page - Troubleshooting Guide

## 🔧 Common Issues & Solutions

### Issue 1: Nothing Shows Up / Black Screen

**Symptoms:**
- Landing page loads but no 3D elements visible
- Console shows no errors
- Background is just black/transparent

**Solutions:**

1. **Check WebGL Support:**
```javascript
// Open browser console and run:
const canvas = document.createElement('canvas');
const gl = canvas.getContext('webgl2');
console.log('WebGL2 supported:', !!gl);
```

2. **Check Browser:**
- Update to latest Chrome/Firefox/Safari
- Enable hardware acceleration in browser settings
- Clear browser cache

3. **Check Console Errors:**
- Open DevTools (F12)
- Look for errors in Console tab
- Common: "WebGL context lost" or "out of memory"

4. **Reduce Complexity:**
```tsx
// In Landing.tsx, switch to Simple3D:
import Simple3D from "@/components/landing/Simple3D";
<Suspense fallback={<div>Loading...</div>}>
  <Simple3D />
</Suspense>
```

### Issue 2: Very Low FPS / Laggy

**Symptoms:**
- Animations are choppy
- Page feels slow
- Mouse interaction delayed

**Solutions:**

1. **Check FPS:**
```tsx
// Add to Landing.tsx temporarily:
import { StatsOverlay } from "@/components/landing/Performance3D";
const [fps, setFps] = useState(60);
return (
  <>
    <StatsOverlay fps={fps} />
    {/* Your content */}
  </>
);
```

2. **Reduce Particle Count:**
```tsx
// In Hero3D.tsx, find:
const particles = useMemo(() => {
  const positions = new Float32Array(200 * 3); // Change 200 to 50
  // ...
}, []);
```

3. **Lower Pixel Ratio:**
```tsx
// In any 3D component Canvas:
<Canvas
  dpr={[0.5, 1]} // Was [1, 2]
  // ...
/>
```

4. **Disable Antialiasing:**
```tsx
<Canvas
  gl={{ 
    antialias: false, // Was true
    powerPreference: 'low-power'
  }}
/>
```

5. **Use Simple Version:**
```tsx
// Switch to lightweight version:
import { Simple3D } from "@/components/landing/Simple3D";
```

### Issue 3: Elements Position Wrong

**Symptoms:**
- 3D objects appear in wrong place
- Objects too big or too small
- Objects off-screen

**Solutions:**

1. **Check Camera Position:**
```tsx
<Canvas
  camera={{ position: [0, 0, 10] }} // Adjust Z value
  // Larger Z = further away
/>
```

2. **Adjust Object Position:**
```tsx
<mesh position={[x, y, z]}>
  {/* x: left/right, y: up/down, z: forward/back */}
</mesh>
```

3. **Check Field of View:**
```tsx
<Canvas
  camera={{ 
    position: [0, 0, 10],
    fov: 75 // Lower = zoomed in, Higher = zoomed out
  }}
/>
```

### Issue 4: Colors Look Wrong / Washed Out

**Symptoms:**
- Elements appear too dark or too bright
- No visible glow effects
- Colors different from expected

**Solutions:**

1. **Increase Emissive Intensity:**
```tsx
<meshStandardMaterial
  color="#6366f1"
  emissive="#6366f1"
  emissiveIntensity={0.8} // Increase from 0.2
/>
```

2. **Add More Lights:**
```tsx
<pointLight position={[10, 10, 10]} intensity={2} /> // Increase intensity
<ambientLight intensity={0.8} /> // Increase ambient
```

3. **Check Color Values:**
```tsx
// Make sure colors are valid hex:
color="#6366f1" // ✅ Correct
color="blue"     // ❌ Use hex instead
```

### Issue 5: Mobile Performance Issues

**Symptoms:**
- Works great on desktop
- Slow/laggy on mobile
- Phone gets hot

**Solutions:**

1. **Use Smart3D (Auto-Detect):**
```tsx
import { Smart3D } from "@/components/landing/Simple3D";

<Suspense fallback={<div>Loading...</div>}>
  <Smart3D />
</Suspense>
```

2. **Manual Mobile Detection:**
```tsx
const [isMobile, setIsMobile] = useState(
  /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
);

{!isMobile && <Hero3D />}
{isMobile && <Simple3D />}
```

3. **Disable 3D on Mobile:**
```tsx
{!isMobile && (
  <Suspense fallback={null}>
    <Hero3D />
  </Suspense>
)}
```

### Issue 6: TypeScript Errors

**Symptoms:**
- Red squiggly lines in IDE
- Build fails with type errors

**Solutions:**

1. **Check Imports:**
```tsx
// Make sure you have the @types:
import * as THREE from 'three';
import { useRef } from 'react';

// Refs should be typed:
const meshRef = useRef<THREE.Mesh>(null);
```

2. **Install Type Definitions:**
```bash
npm install --save-dev @types/three
```

3. **Check tsconfig.json:**
```json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "jsx": "react-jsx"
  }
}
```

### Issue 7: Build Fails

**Symptoms:**
- `npm run build` fails
- Production build errors

**Solutions:**

1. **Check Dependencies:**
```bash
npm install three @react-three/fiber @react-three/drei
```

2. **Clear Cache:**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

3. **Check Import Paths:**
```tsx
// Use @ alias:
import Hero3D from "@/components/landing/Hero3D"; // ✅
// Not relative:
import Hero3D from "../../components/landing/Hero3D"; // ❌
```

### Issue 8: Memory Leak / Page Slows Over Time

**Symptoms:**
- Page fast initially
- Gets slower over time
- Memory usage increases

**Solutions:**

1. **Add Cleanup in useFrame:**
```tsx
useFrame((state) => {
  if (!meshRef.current) return; // Guard clause
  // Your animation
});
```

2. **Cleanup on Unmount:**
```tsx
useEffect(() => {
  return () => {
    // Dispose geometries and materials
    if (geometryRef.current) geometryRef.current.dispose();
    if (materialRef.current) materialRef.current.dispose();
  };
}, []);
```

3. **Limit Active Canvases:**
```tsx
// Don't create too many Canvas instances
// Reuse existing Canvas when possible
```

### Issue 9: Suspense Warnings

**Symptoms:**
- Console warnings about Suspense
- "A component suspended..." messages

**Solutions:**

1. **Check Lazy Imports:**
```tsx
// Make sure components are default exports:
export default function Hero3D() { /* ... */ }

// Import correctly:
const Hero3D = lazy(() => import("@/components/landing/Hero3D"));
```

2. **Add Fallback:**
```tsx
<Suspense fallback={<div className="h-screen bg-gradient-to-b from-background to-background/80" />}>
  <Hero3D />
</Suspense>
```

### Issue 10: Clicking Through 3D Elements

**Symptoms:**
- Can't click buttons behind 3D
- 3D blocks interaction

**Solutions:**

1. **Add Pointer Events None:**
```tsx
<div className="absolute inset-0 -z-10 pointer-events-none">
  <Canvas>
    {/* 3D content */}
  </Canvas>
</div>
```

2. **Adjust Z-Index:**
```tsx
{/* 3D Background */}
<div className="-z-10">
  <Canvas>...</Canvas>
</div>

{/* Interactive Content */}
<div className="relative z-10">
  <Button>Click Me</Button>
</div>
```

## 🆘 Emergency Fallback

If nothing works and you need the site running NOW:

### Option 1: Disable All 3D

```tsx
// In Landing.tsx, comment out:
// <Suspense fallback={...}>
//   <Hero3D />
// </Suspense>

// And uncomment the old gradient background
```

### Option 2: Use Gradient Fallback

```tsx
import { GradientFallback } from "@/components/landing/Simple3D";

// Replace all 3D with:
<GradientFallback />
```

### Option 3: Conditional Loading

```tsx
const [enable3D, setEnable3D] = useState(true);

{enable3D ? (
  <Suspense fallback={<GradientFallback />}>
    <Hero3D />
  </Suspense>
) : (
  <GradientFallback />
)}

{/* Add toggle for testing */}
<button onClick={() => setEnable3D(!enable3D)}>
  Toggle 3D
</button>
```

## 🔍 Debug Mode

### Enable Performance Monitoring

```tsx
// In Hero3D.tsx:
import { PerformanceMonitor, StatsOverlay } from './Performance3D';

function Scene3D() {
  const [fps, setFps] = useState(60);
  
  return (
    <>
      <PerformanceMonitor 
        enabled={true}
        onPerformanceChange={setFps} 
      />
      {/* Your scene */}
    </>
  );
}

// Add overlay to Landing.tsx:
<StatsOverlay fps={fps} />
```

### Log Object Positions

```tsx
useFrame((state) => {
  if (meshRef.current) {
    console.log('Position:', meshRef.current.position);
    console.log('Rotation:', meshRef.current.rotation);
  }
});
```

## 📊 Performance Checklist

Before deploying, check:

- [ ] FPS > 30 on target devices
- [ ] No console errors
- [ ] Smooth animations
- [ ] Proper fallbacks
- [ ] Mobile tested
- [ ] Memory usage stable
- [ ] Load time < 3s
- [ ] Interactive elements work

## 🆘 Still Having Issues?

1. **Check Browser DevTools:**
   - Console for errors
   - Performance tab for bottlenecks
   - Network tab for failed loads

2. **Test Different Browsers:**
   - Chrome (best support)
   - Firefox (good support)
   - Safari (good support)
   - Edge (good support)

3. **Check Device Capabilities:**
   ```javascript
   console.log('GPU:', navigator.gpu);
   console.log('Hardware Concurrency:', navigator.hardwareConcurrency);
   console.log('Memory:', navigator.deviceMemory);
   ```

4. **Use Simple Version First:**
   Get Simple3D working before Hero3D

5. **Build Incrementally:**
   Add one 3D element at a time

## 💡 Pro Tips

1. **Always provide fallbacks**
2. **Test on real devices, not just DevTools mobile mode**
3. **Monitor performance in production**
4. **Start simple, add complexity gradually**
5. **Keep particle counts reasonable**
6. **Use lazy loading**
7. **Dispose of unused resources**

---

**Most issues are solved by using Simple3D or Smart3D instead of Hero3D!** 

If you're still stuck, review the documentation or check the component code - it's well-commented! 🚀

