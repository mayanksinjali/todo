import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getProceduralFabricTexture } from './TextureEngine';
import { generateGraphicTexture } from './GraphicCanvasGenerator';

export function ProceduralHoodie({
  silhouette = 'hoodie',
  fabric = 'cotton',
  fabricData,
  colorway = '#111215',
  graphic = 'tokyo_2099',
  graphicPlacement = 'chest',
  printColor = '#FFFFFF',
  customText = 'NEO-STREET',
  customSub = 'EST. 2099',
  hardware = 'stealth',
  hardwareData,
  drawstringColor = 'match',
  isWireframe = false,
}) {
  const groupRef = useRef();

  // Procedural Bump / Weave Texture
  const bumpTexture = useMemo(() => {
    return getProceduralFabricTexture(fabric);
  }, [fabric]);

  // Dynamic Graphic Screenprint Texture
  const graphicTexture = useMemo(() => {
    return generateGraphicTexture(graphic, printColor, customText, customSub);
  }, [graphic, printColor, customText, customSub]);

  // Drawstring color resolve
  const actualDrawstringColor = useMemo(() => {
    if (drawstringColor === 'match') return colorway;
    if (drawstringColor === 'black') return '#111111';
    if (drawstringColor === 'orange') return '#FF5500';
    if (drawstringColor === 'acid') return '#D2FF00';
    if (drawstringColor === 'white') return '#FFFFFF';
    return colorway;
  }, [drawstringColor, colorway]);

  // Subtle natural idle cloth breathing animation
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.03;
      // Very slight idle twist
      groupRef.current.rotation.y = Math.sin(t * 0.8) * 0.02;
    }
  });

  // Base Garment Material
  const garmentMaterial = useMemo(() => {
    return (
      <meshStandardMaterial
        color={colorway}
        roughness={fabricData?.roughness ?? 0.88}
        metalness={fabricData?.metalness ?? 0.04}
        bumpMap={bumpTexture}
        bumpScale={fabricData?.bumpScale ?? 0.08}
        wireframe={isWireframe}
        side={THREE.DoubleSide}
      />
    );
  }, [colorway, fabricData, bumpTexture, isWireframe]);

  // Ribbed Trim Material (slightly darker tone & more tactile bump)
  const ribMaterial = useMemo(() => {
    const c = new THREE.Color(colorway).multiplyScalar(0.85);
    return (
      <meshStandardMaterial
        color={c}
        roughness={Math.min(1.0, (fabricData?.roughness ?? 0.88) + 0.1)}
        metalness={0.02}
        bumpMap={bumpTexture}
        bumpScale={0.12}
        wireframe={isWireframe}
      />
    );
  }, [colorway, fabricData, bumpTexture, isWireframe]);

  // Metallic Hardware Material (Aglets / Zippers)
  const hardwareMaterial = useMemo(() => {
    return (
      <meshStandardMaterial
        color={hardwareData?.hex ?? '#1c1c1f'}
        metalness={hardware === 'stealth' ? 0.6 : 0.95}
        roughness={hardware === 'stealth' ? 0.4 : 0.15}
        wireframe={isWireframe}
      />
    );
  }, [hardware, hardwareData, isWireframe]);

  // Graphic Screenprint Decal Material
  const decalMaterial = useMemo(() => {
    if (graphic === 'none') return null;
    return (
      <meshBasicMaterial
        map={graphicTexture}
        transparent={true}
        depthWrite={false}
        polygonOffset={true}
        polygonOffsetFactor={-4}
        side={THREE.DoubleSide}
      />
    );
  }, [graphic, graphicTexture]);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* ================================================================ */}
      {/* 1. OVERSIZED BOXY HOODIE SILHOUETTE */}
      {/* ================================================================ */}
      {silhouette === 'hoodie' && (
        <group>
          {/* Main Torso - Boxy Streetwear Cut */}
          <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.82, 0.78, 1.45, 32, 16]} />
            {garmentMaterial}
          </mesh>

          {/* Upper Chest / Shoulder Bulk Layer */}
          <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.92, 0.84, 0.45, 32]} />
            {garmentMaterial}
          </mesh>

          {/* Ribbed Bottom Waist Hem */}
          <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.76, 0.74, 0.18, 32]} />
            {ribMaterial}
          </mesh>

          {/* Oversized 3D Hood */}
          <group position={[0, 0.92, -0.08]}>
            {/* Outer Hood Dome */}
            <mesh position={[0, 0.28, -0.15]} castShadow receiveShadow>
              <sphereGeometry args={[0.58, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.78]} />
              {garmentMaterial}
            </mesh>
            {/* Hood Opening Rim / Collar Wrap */}
            <mesh position={[0, 0.05, 0.12]} rotation={[Math.PI * 0.25, 0, 0]} castShadow>
              <torusGeometry args={[0.44, 0.12, 16, 32, Math.PI * 1.5]} />
              {garmentMaterial}
            </mesh>
            {/* Inner Hood Dark Shadow Liner */}
            <mesh position={[0, 0.24, -0.12]}>
              <sphereGeometry args={[0.52, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.7]} />
              <meshStandardMaterial color="#07070a" roughness={0.9} side={THREE.BackSide} />
            </mesh>
          </group>

          {/* Left Sleeve (Relaxed Drop-Shoulder) */}
          <group position={[-0.96, 0.45, 0]} rotation={[0, 0, 0.48]}>
            <mesh position={[0, -0.55, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.34, 0.22, 1.25, 24]} />
              {garmentMaterial}
            </mesh>
            {/* Left Ribbed Wrist Cuff */}
            <mesh position={[0, -1.22, 0]} castShadow>
              <cylinderGeometry args={[0.21, 0.19, 0.16, 24]} />
              {ribMaterial}
            </mesh>
          </group>

          {/* Right Sleeve (Relaxed Drop-Shoulder) */}
          <group position={[0.96, 0.45, 0]} rotation={[0, 0, -0.48]}>
            <mesh position={[0, -0.55, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.34, 0.22, 1.25, 24]} />
              {garmentMaterial}
            </mesh>
            {/* Right Ribbed Wrist Cuff */}
            <mesh position={[0, -1.22, 0]} castShadow>
              <cylinderGeometry args={[0.21, 0.19, 0.16, 24]} />
              {ribMaterial}
            </mesh>
          </group>

          {/* Kangaroo Front Utility Pocket */}
          <group position={[0, -0.22, 0.46]} rotation={[-0.06, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.88, 0.48, 0.18]} />
              {garmentMaterial}
            </mesh>
            {/* Pocket Top Seam Highlight */}
            <mesh position={[0, 0.24, 0.08]}>
              <boxGeometry args={[0.9, 0.04, 0.04]} />
              {ribMaterial}
            </mesh>
          </group>

          {/* 3D Hanging Drawstrings & Metal Aglets */}
          <group position={[0, 0.72, 0.42]}>
            {/* Left Drawstring */}
            <group position={[-0.14, 0, 0]}>
              <mesh position={[0, -0.28, 0]} rotation={[0.08, 0, -0.04]}>
                <cylinderGeometry args={[0.016, 0.016, 0.58, 12]} />
                <meshStandardMaterial color={actualDrawstringColor} roughness={0.7} />
              </mesh>
              {/* Left Metallic Aglet Tip */}
              <mesh position={[-0.02, -0.58, 0.03]} rotation={[0.08, 0, -0.04]} castShadow>
                <cylinderGeometry args={[0.024, 0.024, 0.09, 16]} />
                {hardwareMaterial}
              </mesh>
            </group>

            {/* Right Drawstring */}
            <group position={[0.14, 0, 0]}>
              <mesh position={[0, -0.32, 0]} rotation={[0.06, 0, 0.03]}>
                <cylinderGeometry args={[0.016, 0.016, 0.65, 12]} />
                <meshStandardMaterial color={actualDrawstringColor} roughness={0.7} />
              </mesh>
              {/* Right Metallic Aglet Tip */}
              <mesh position={[0.02, -0.66, 0.02]} rotation={[0.06, 0, 0.03]} castShadow>
                <cylinderGeometry args={[0.024, 0.024, 0.09, 16]} />
                {hardwareMaterial}
              </mesh>
            </group>
          </group>
        </group>
      )}

      {/* ================================================================ */}
      {/* 2. TECHWEAR WIND ANORAK SILHOUETTE */}
      {/* ================================================================ */}
      {silhouette === 'anorak' && (
        <group>
          {/* Main Tactical Torso */}
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.88, 0.82, 1.55, 32]} />
            {garmentMaterial}
          </mesh>

          {/* High Stand Collar */}
          <mesh position={[0, 0.98, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.48, 0.35, 32]} />
            {garmentMaterial}
          </mesh>

          {/* Quarter-Zip Metallic Track */}
          <mesh position={[0, 0.82, 0.46]}>
            <boxGeometry args={[0.06, 0.48, 0.03]} />
            {hardwareMaterial}
          </mesh>

          {/* Zip Slider / Pull Tab */}
          <mesh position={[0, 0.72, 0.48]}>
            <boxGeometry args={[0.08, 0.12, 0.04]} />
            {hardwareMaterial}
          </mesh>

          {/* Tactical Center Flap Pouch */}
          <group position={[0, 0.15, 0.48]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.92, 0.52, 0.14]} />
              {garmentMaterial}
            </mesh>
            {/* Magnetic Flap Cover */}
            <mesh position={[0, 0.24, 0.04]}>
              <boxGeometry args={[0.94, 0.12, 0.1]} />
              <meshStandardMaterial color="#1a1a24" roughness={0.5} />
            </mesh>
          </group>

          {/* Weatherproof Storm Cuffs & Sleeves */}
          <group position={[-1.02, 0.48, 0]} rotation={[0, 0, 0.42]}>
            <mesh position={[0, -0.6, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.36, 0.24, 1.3, 24]} />
              {garmentMaterial}
            </mesh>
            {/* Velcro Strap Cuff */}
            <mesh position={[0, -1.26, 0]} castShadow>
              <cylinderGeometry args={[0.25, 0.23, 0.14, 24]} />
              <meshStandardMaterial color="#1f1f2a" roughness={0.6} />
            </mesh>
          </group>

          <group position={[1.02, 0.48, 0]} rotation={[0, 0, -0.42]}>
            <mesh position={[0, -0.6, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.36, 0.24, 1.3, 24]} />
              {garmentMaterial}
            </mesh>
            <mesh position={[0, -1.26, 0]} castShadow>
              <cylinderGeometry args={[0.25, 0.23, 0.14, 24]} />
              <meshStandardMaterial color="#1f1f2a" roughness={0.6} />
            </mesh>
          </group>

          {/* Bottom Tactical Drawcord Hem */}
          <mesh position={[0, -0.64, 0]} castShadow>
            <cylinderGeometry args={[0.82, 0.80, 0.12, 32]} />
            <meshStandardMaterial color="#161622" roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* ================================================================ */}
      {/* 3. CYBER HEAVYWEIGHT TEE SILHOUETTE */}
      {/* ================================================================ */}
      {silhouette === 'tee' && (
        <group>
          {/* Boxy Heavyweight Torso */}
          <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.82, 0.84, 1.5, 32]} />
            {garmentMaterial}
          </mesh>

          {/* Heavy Ribbed Crewneck Collar */}
          <mesh position={[0, 0.86, 0]} castShadow>
            <torusGeometry args={[0.36, 0.09, 16, 32]} rotation={[Math.PI / 2, 0, 0]} />
            {ribMaterial}
          </mesh>

          {/* Oversized Dropped Sleeves */}
          <group position={[-0.92, 0.58, 0]} rotation={[0, 0, 0.65]}>
            <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.36, 0.32, 0.75, 24]} />
              {garmentMaterial}
            </mesh>
          </group>

          <group position={[0.92, 0.58, 0]} rotation={[0, 0, -0.65]}>
            <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.36, 0.32, 0.75, 24]} />
              {garmentMaterial}
            </mesh>
          </group>

          {/* Raw Cut Bottom Edge */}
          <mesh position={[0, -0.66, 0]}>
            <cylinderGeometry args={[0.84, 0.84, 0.04, 32]} />
            {ribMaterial}
          </mesh>
        </group>
      )}

      {/* ================================================================ */}
      {/* DYNAMIC GRAPHIC SCREENPRINT DECAL OVERLAYS */}
      {/* ================================================================ */}
      {decalMaterial && (
        <group>
          {/* CHEST PLACEMENT */}
          {graphicPlacement === 'chest' && (
            <mesh position={[0, silhouette === 'hoodie' ? 0.34 : 0.38, 0.44]} rotation={[-0.04, 0, 0]}>
              <planeGeometry args={[0.62, 0.62]} />
              {decalMaterial}
            </mesh>
          )}

          {/* BACK OVERSIZED HERO PLACEMENT */}
          {graphicPlacement === 'back' && (
            <mesh position={[0, 0.18, -0.44]} rotation={[0.04, Math.PI, 0]}>
              <planeGeometry args={[0.82, 0.82]} />
              {decalMaterial}
            </mesh>
          )}

          {/* LEFT SLEEVE PLACEMENT */}
          {graphicPlacement === 'sleeve' && (
            <mesh
              position={[-0.98, 0.28, 0.12]}
              rotation={[0, -Math.PI / 2, -0.48]}
            >
              <planeGeometry args={[0.42, 0.72]} />
              {decalMaterial}
            </mesh>
          )}

          {/* POCKET MINIMAL BADGE PLACEMENT */}
          {graphicPlacement === 'pocket' && silhouette === 'hoodie' && (
            <mesh position={[0, -0.22, 0.56]} rotation={[-0.06, 0, 0]}>
              <planeGeometry args={[0.42, 0.34]} />
              {decalMaterial}
            </mesh>
          )}
        </group>
      )}

      {/* Brand Holographic Hem Tag */}
      <group position={[0.64, -0.58, 0.36]} rotation={[0, 0.4, 0]}>
        <mesh>
          <boxGeometry args={[0.12, 0.08, 0.02]} />
          <meshStandardMaterial color="#FF5500" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
