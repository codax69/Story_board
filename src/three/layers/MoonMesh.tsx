import React, { useRef } from 'react';
import { useFrame, extend } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import bloomVert from '../shaders/bloom.vert.glsl';
import bloomFrag from '../shaders/bloom.frag.glsl';

export const BloomMaterial = shaderMaterial(
  {
    uTime: 0,
    uOpacity: 1.0,
    uGlowColor: new THREE.Color('#fef08a'),
    uIntensity: 1.2,
    uRadius: 0.22
  },
  bloomVert,
  bloomFrag
);

extend({ BloomMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      bloomMaterial: any;
    }
  }
}

interface MoonMeshProps {
  position?: [number, number, number];
  scale?: number;
  opacity?: number;
  glowColor?: string;
  intensity?: number;
}

export const MoonMesh: React.FC<MoonMeshProps> = ({
  position = [0, 1.2, 0],
  scale = 1.2,
  opacity = 1.0,
  glowColor = '#fde68a',
  intensity = 1.3
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const initialPos = useRef(new THREE.Vector3(...position));

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uTime += delta;
      materialRef.current.uOpacity = opacity;
      materialRef.current.uIntensity = intensity;
      materialRef.current.uGlowColor.set(glowColor);
    }

    if (meshRef.current) {
      // Subtle mouse drift parallax (±8px equivalent in 3D units)
      const targetX = initialPos.current.x + state.pointer.x * 0.15;
      const targetY = initialPos.current.y + state.pointer.y * 0.15;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.05);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.05);
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={[scale, scale, 1]}>
      <planeGeometry args={[2, 2]} />
      <bloomMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

export default MoonMesh;
