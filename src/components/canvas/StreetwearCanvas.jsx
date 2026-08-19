import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ProceduralHoodie } from './ProceduralHoodie';
import { LightingRig } from './LightingRig';
import { LIGHTING_PRESETS } from '../../data/customizerData';

function CanvasLoader() {
  return (
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[0.4, 0.4, 0.4]} />
      <meshStandardMaterial color="#FF5500" wireframe />
    </mesh>
  );
}

export function StreetwearCanvas({
  customizerState,
  isAutoRotate = false,
  isWireframe = false,
  cameraView = 'front',
  canvasRef,
}) {
  const controlsRef = useRef();

  // Find active lighting preset settings
  const currentLighting = LIGHTING_PRESETS.find(
    (l) => l.id === customizerState.lightingPreset
  ) || LIGHTING_PRESETS[0];

  // Camera angle transition when cameraView changes
  useEffect(() => {
    if (!controlsRef.current) return;
    const controls = controlsRef.current;

    if (cameraView === 'front') {
      controls.object.position.set(0, 0.3, 3.2);
      controls.target.set(0, 0, 0);
    } else if (cameraView === 'back') {
      controls.object.position.set(0, 0.3, -3.2);
      controls.target.set(0, 0, 0);
    } else if (cameraView === 'sleeve') {
      controls.object.position.set(-3.0, 0.4, 1.2);
      controls.target.set(-0.5, 0.2, 0);
    } else if (cameraView === 'detail') {
      controls.object.position.set(0, 0.4, 1.9);
      controls.target.set(0, 0.3, 0);
    }
    controls.update();
  }, [cameraView]);

  return (
    <div className="relative w-full h-full min-h-[480px] select-none bg-gradient-to-b from-[#0e0e15] via-[#09090e] to-[#050508]">
      {/* Canvas Layer */}
      <Canvas
        ref={canvasRef}
        shadows
        camera={{ position: [0, 0.3, 3.2], fov: 42 }}
        gl={{
          preserveDrawingBuffer: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<CanvasLoader />}>
          {/* Studio Lighting */}
          <LightingRig
            lightingPreset={customizerState.lightingPreset}
            accentColor={customizerState.accentLight}
            ambientIntensity={currentLighting.ambient}
            keyIntensity={currentLighting.key}
          />

          {/* Procedural 3D Garment Mesh */}
          <ProceduralHoodie
            silhouette={customizerState.silhouette}
            fabric={customizerState.fabric}
            fabricData={customizerState.fabricData}
            colorway={customizerState.colorwayHex}
            graphic={customizerState.graphic}
            graphicPlacement={customizerState.graphicPlacement}
            printColor={customizerState.printColor}
            customText={customizerState.customText}
            customSub={customizerState.customSub}
            hardware={customizerState.hardware}
            hardwareData={customizerState.hardwareData}
            drawstringColor={customizerState.drawstringColor}
            isWireframe={isWireframe}
          />

          {/* Damped, Constrained OrbitControls */}
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            enableZoom={true}
            enableDamping={true}
            dampingFactor={0.06}
            minDistance={1.8}
            maxDistance={4.8}
            minPolarAngle={Math.PI / 4.2}
            maxPolarAngle={Math.PI / 1.75}
            autoRotate={isAutoRotate}
            autoRotateSpeed={1.8}
          />
        </Suspense>
      </Canvas>

      {/* Cyber Grid Background Accents */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-4 left-4 pointer-events-none font-mono text-[10px] text-cyber-400 tracking-widest uppercase flex items-center space-x-2">
        <span className="inline-block w-2 h-2 rounded-full bg-brand-orange animate-ping" />
        <span>3D_ENGINE: WEBGL // ORBIT_ACTIVE</span>
      </div>

      <div className="absolute bottom-4 left-4 pointer-events-none font-mono text-[10px] text-cyber-500 hidden sm:block">
        <span>INTERACTION: DRAG TO ROTATE // SCROLL TO ZOOM</span>
      </div>
    </div>
  );
}
