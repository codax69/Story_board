import React from 'react';
import Starfield from './layers/Starfield';
import MoonMesh from './layers/MoonMesh';
import BookCoverTransition from './layers/BookCoverTransition';

interface SceneGraphProps {
  activeSceneId: string;
  scene01Progress: number;
}

export const SceneGraph: React.FC<SceneGraphProps> = ({
  activeSceneId,
  scene01Progress
}) => {
  // Determine Scene 01 elements visibility & opacity
  const isScene01Active = activeSceneId === '01' || activeSceneId === '02';
  const scene01Opacity = Math.max(0, 1 - scene01Progress * 1.5);
  const moonOpacity = Math.max(0, 1 - scene01Progress * 1.8);

  return (
    <>
      {/* Scene 01 Cover 3D Layers */}
      {isScene01Active && (
        <group>
          {/* 1. Custom GLSL Starfield Layer */}
          <Starfield opacity={scene01Opacity} speed={0.8} />

          {/* 2. Custom GLSL Bloom Crescent Moon Layer */}
          <MoonMesh
            position={[0, 1.4, 0]}
            scale={1.3}
            opacity={moonOpacity}
            glowColor="#fef08a"
            intensity={1.4}
          />

          {/* 3. Physical 3D Book Cover Open Hinge Wipe */}
          <BookCoverTransition
            openProgress={scene01Progress}
            opacity={1.0}
          />
        </group>
      )}
    </>
  );
};

export default SceneGraph;
