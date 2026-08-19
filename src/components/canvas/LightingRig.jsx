import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function LightingRig({
  lightingPreset = 'darkroom',
  accentColor = '#FF5500',
  ambientIntensity = 0.5,
  keyIntensity = 1.6,
}) {
  const neonLightRef = useRef();

  // Subtle pulsing glow for the neon rim light
  useFrame((state) => {
    if (neonLightRef.current) {
      const t = state.clock.getElapsedTime();
      neonLightRef.current.intensity = 2.4 + Math.sin(t * 3.0) * 0.35;
    }
  });

  return (
    <group>
      {/* Soft Ambient Fill */}
      <ambientLight intensity={ambientIntensity} />

      {/* Main Studio Key Light (Top-Front Right Softbox) */}
      <directionalLight
        position={[3.5, 4.5, 4.0]}
        intensity={keyIntensity}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={15}
        shadow-camera-left={-2.5}
        shadow-camera-right={2.5}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-2.5}
        shadow-bias={-0.0001}
      />

      {/* Fill Light (Left Softbox Warm/Cool) */}
      <directionalLight
        position={[-3.5, 2.0, 3.0]}
        intensity={keyIntensity * 0.45}
        color="#c8d2e6"
      />

      {/* Top Overhead Light for Collar/Hood Definition */}
      <spotLight
        position={[0, 5, 0.5]}
        angle={0.6}
        penumbra={0.8}
        intensity={1.2}
        color="#ffffff"
      />

      {/* Neon Cyber Rim / Accent Edge Light (Behind & Side) */}
      <pointLight
        ref={neonLightRef}
        position={[-2.8, 0.8, -2.4]}
        intensity={2.8}
        distance={10}
        color={accentColor}
      />

      {/* Secondary Rim / Counter Accent */}
      <pointLight
        position={[2.6, -0.4, -2.0]}
        intensity={1.4}
        distance={8}
        color={accentColor}
      />

      {/* Ground Floor Shadow Plane */}
      <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <shadowMaterial opacity={0.4} />
      </mesh>

      {/* Ground Cyber Coordinate Grid */}
      <gridHelper
        args={[10, 20, accentColor, '#1a1a28']}
        position={[0, -1.36, 0]}
      />
    </group>
  );
}
