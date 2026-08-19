import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BookCoverTransitionProps {
  openProgress: number; // 0 = closed, 1 = fully open
  opacity?: number;
}

export const BookCoverTransition: React.FC<BookCoverTransitionProps> = ({
  openProgress = 0,
  opacity = 1.0
}) => {
  const leftPageRef = useRef<THREE.Group>(null);
  const rightPageRef = useRef<THREE.Group>(null);

  useFrame(() => {
    // Easing the angle based on openProgress
    const targetAngle = openProgress * Math.PI * 0.65; // ~117 degrees open
    
    if (leftPageRef.current) {
      leftPageRef.current.rotation.y = -targetAngle;
      // Slight push back as it opens
      leftPageRef.current.position.z = -openProgress * 0.4;
    }
    if (rightPageRef.current) {
      rightPageRef.current.rotation.y = targetAngle;
      rightPageRef.current.position.z = -openProgress * 0.4;
    }
  });

  if (openProgress >= 1) return null;

  return (
    <group position={[0, 0, 1]} visible={opacity > 0}>
      {/* Left Cover Leaf — Pivot point at right edge (x = 0) */}
      <group ref={leftPageRef} position={[0, 0, 0]}>
        <mesh position={[-1.75, 0, 0]}>
          <planeGeometry args={[3.5, 4.8]} />
          <meshStandardMaterial
            color="#14141c"
            roughness={0.8}
            metalness={0.1}
            transparent
            opacity={opacity * (1 - openProgress * 0.5)}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Decorative gold foil spine/border */}
        <mesh position={[-0.03, 0, 0.01]}>
          <planeGeometry args={[0.06, 4.8]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={opacity * 0.8} />
        </mesh>
      </group>

      {/* Right Cover Leaf — Pivot point at left edge (x = 0) */}
      <group ref={rightPageRef} position={[0, 0, 0]}>
        <mesh position={[1.75, 0, 0]}>
          <planeGeometry args={[3.5, 4.8]} />
          <meshStandardMaterial
            color="#14141c"
            roughness={0.8}
            metalness={0.1}
            transparent
            opacity={opacity * (1 - openProgress * 0.5)}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Decorative gold foil spine/border */}
        <mesh position={[0.03, 0, 0.01]}>
          <planeGeometry args={[0.06, 4.8]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={opacity * 0.8} />
        </mesh>
      </group>
    </group>
  );
};

export default BookCoverTransition;
