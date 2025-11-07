import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useState } from 'react';

/**
 * Performance monitoring component for 3D scenes
 * Shows FPS and enables performance debugging
 */
export function PerformanceMonitor({ 
  enabled = false,
  onPerformanceChange 
}: { 
  enabled?: boolean;
  onPerformanceChange?: (fps: number) => void;
}) {
  const [fps, setFps] = useState(60);
  const [frameCount, setFrameCount] = useState(0);
  const [lastTime, setLastTime] = useState(performance.now());

  useFrame(() => {
    if (!enabled) return;

    const currentTime = performance.now();
    const newFrameCount = frameCount + 1;
    
    setFrameCount(newFrameCount);

    // Update FPS every second
    if (currentTime >= lastTime + 1000) {
      const currentFps = Math.round((newFrameCount * 1000) / (currentTime - lastTime));
      setFps(currentFps);
      setFrameCount(0);
      setLastTime(currentTime);
      
      if (onPerformanceChange) {
        onPerformanceChange(currentFps);
      }
    }
  });

  if (!enabled) return null;

  return null; // This is just for monitoring, no visual output
}

/**
 * Stats overlay component to display FPS
 */
export function StatsOverlay({ fps }: { fps: number }) {
  const getColor = () => {
    if (fps >= 55) return 'text-green-400';
    if (fps >= 30) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="fixed top-4 right-4 z-50 bg-black/80 text-white px-3 py-2 rounded-lg font-mono text-xs">
      <div className={`${getColor()} font-bold`}>
        FPS: {fps}
      </div>
    </div>
  );
}

/**
 * Adaptive quality component
 * Automatically reduces quality if performance drops
 */
export function AdaptiveQuality({ children }: { children: React.ReactNode }) {
  const [quality, setQuality] = useState<'high' | 'medium' | 'low'>('high');
  const { gl } = useThree();

  const handlePerformanceChange = (fps: number) => {
    if (fps < 30 && quality !== 'low') {
      setQuality('low');
      gl.setPixelRatio(0.5);
      console.log('3D Quality: LOW (FPS < 30)');
    } else if (fps < 50 && fps >= 30 && quality !== 'medium') {
      setQuality('medium');
      gl.setPixelRatio(1);
      console.log('3D Quality: MEDIUM (FPS 30-50)');
    } else if (fps >= 55 && quality !== 'high') {
      setQuality('high');
      gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      console.log('3D Quality: HIGH (FPS > 55)');
    }
  };

  return (
    <>
      <PerformanceMonitor 
        enabled 
        onPerformanceChange={handlePerformanceChange} 
      />
      {children}
    </>
  );
}

/**
 * Device capability detector
 */
export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState({
    isMobile: false,
    hasGoodGPU: true,
    supportsWebGL2: true,
    recommendedQuality: 'high' as 'high' | 'medium' | 'low'
  });

  useEffect(() => {
    // Detect mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    // Check WebGL 2
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    const supportsWebGL2 = !!gl;
    
    // Detect GPU (very basic)
    let hasGoodGPU = true;
    if (gl) {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        // Check for integrated/low-end GPUs
        hasGoodGPU = !/intel|mali|adreno\s*[3-5]/i.test(renderer);
      }
    }

    // Determine recommended quality
    let recommendedQuality: 'high' | 'medium' | 'low' = 'high';
    if (isMobile || !hasGoodGPU) {
      recommendedQuality = 'low';
    } else if (!supportsWebGL2) {
      recommendedQuality = 'medium';
    }

    setCapabilities({
      isMobile,
      hasGoodGPU,
      supportsWebGL2,
      recommendedQuality
    });
  }, []);

  return capabilities;
}

/**
 * Fallback component for devices without WebGL support
 */
export function WebGLFallback({ children }: { children: React.ReactNode }) {
  const [supportsWebGL, setSupportsWebGL] = useState(true);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    setSupportsWebGL(!!gl);
  }, []);

  if (!supportsWebGL) {
    return (
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-500/10 to-purple-500/10">
        <div className="absolute inset-0 opacity-[0.08]">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="fallback-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#fallback-grid)" />
          </svg>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

