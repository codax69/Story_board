import React, { Suspense, useMemo } from 'react';
import { Canvas as R3FCanvas } from '@react-three/fiber';

interface SharedCanvasProps {
  children?: React.ReactNode;
  isInteractive?: boolean;
}

export const SharedCanvas: React.FC<SharedCanvasProps> = ({ children, isInteractive = false }) => {
  // Respect performance rule: cap devicePixelRatio at 2x max
  const dpr = useMemo(() => {
    if (typeof window === 'undefined') return 1;
    return Math.min(window.devicePixelRatio || 1, 2);
  }, []);

  return (
    <div
      className={`webgl-canvas-container ${isInteractive ? 'pointer-interactive' : ''}`}
      aria-hidden="true"
    >
      <R3FCanvas
        dpr={dpr}
        camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 1000 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          {children}
        </Suspense>
      </R3FCanvas>
    </div>
  );
};

export default SharedCanvas;
