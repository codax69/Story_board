import React, { useRef } from 'react';
import { useFrame, extend } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import starfieldVert from '../shaders/starfield.vert.glsl';
import starfieldFrag from '../shaders/starfield.frag.glsl';

export const CustomStarfieldMaterial = shaderMaterial(
  {
    uTime: 0,
    uOpacity: 1.0,
    uResolution: new THREE.Vector2(1920, 1080),
    uPointer: new THREE.Vector2(0.5, 0.5)
  },
  starfieldVert,
  starfieldFrag
);

extend({ CustomStarfieldMaterial });

// Type augmentation for JSX
declare global {
  namespace JSX {
    interface IntrinsicElements {
      customStarfieldMaterial: any;
    }
  }
}

interface StarfieldProps {
  opacity?: number;
  speed?: number;
}

export const Starfield: React.FC<StarfieldProps> = ({ opacity = 1.0, speed = 1.0 }) => {
  const materialRef = useRef<any>(null);

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uTime += delta * speed;
      materialRef.current.uOpacity = opacity;
      
      // Normalized pointer mapping
      materialRef.current.uPointer.set(
        (state.pointer.x + 1) * 0.5,
        (state.pointer.y + 1) * 0.5
      );
    }
  });

  return (
    <mesh position={[0, 0, -2]}>
      {/* Full-bleed plane filling camera frustum */}
      <planeGeometry args={[16, 9]} />
      <customStarfieldMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
};

export default Starfield;
