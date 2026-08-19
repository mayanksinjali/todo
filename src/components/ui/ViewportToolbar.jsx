import React, { useState } from 'react';
import { 
  RotateCw, 
  Camera, 
  Layers, 
  Sun, 
  Eye, 
  Maximize2, 
  Palette,
  Compass,
  Check
} from 'lucide-react';
import { LIGHTING_PRESETS } from '../../data/customizerData';
import { playSound } from '../../utils/audio';

const RIM_COLORS = [
  { id: 'orange', name: 'Hazard Orange', hex: '#FF5500' },
  { id: 'cyan', name: 'Cyber Cyan', hex: '#00F0FF' },
  { id: 'acid', name: 'Acid Lime', hex: '#D2FF00' },
  { id: 'purple', name: 'Phantom Violet', hex: '#A855F7' },
  { id: 'white', name: 'Pure Studio White', hex: '#FFFFFF' },
];

export function ViewportToolbar({
  cameraView,
  setCameraView,
  isAutoRotate,
  setIsAutoRotate,
  isWireframe,
  setIsWireframe,
  lightingPreset,
  setLightingPreset,
  accentLight,
  setAccentLight,
  canvasRef,
}) {
  const [showLightingMenu, setShowLightingMenu] = useState(false);
  const [snapshotSuccess, setSnapshotSuccess] = useState(false);

  // Take high-res 3D snapshot
  const handleSnapshot = () => {
    playSound('checkout');
    try {
      const canvas = document.querySelector('canvas');
      if (!canvas) return;
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `neo-threads-custom-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      setSnapshotSuccess(true);
      setTimeout(() => setSnapshotSuccess(false), 2000);
    } catch (err) {
      console.error('Failed to take snapshot:', err);
    }
  };

  return (
    <div className="absolute top-4 right-4 z-20 flex flex-col items-end space-y-2 select-none">
      {/* Primary Toolbar Glass Bar */}
      <div className="bg-cyber-900/90 backdrop-blur-md border border-cyber-700/80 p-1.5 rounded-sm flex items-center space-x-1 shadow-2xl">
        {/* Camera Angle Presets */}
        <div className="flex items-center space-x-1 border-r border-cyber-700/80 pr-2 mr-1">
          <button
            onClick={() => {
              playSound('click');
              setCameraView('front');
            }}
            className={`px-2.5 py-1 font-mono text-[11px] font-bold rounded-sm transition-all ${
              cameraView === 'front'
                ? 'bg-brand-orange text-black'
                : 'text-cyber-300 hover:text-white hover:bg-cyber-800'
            }`}
          >
            FRONT
          </button>
          <button
            onClick={() => {
              playSound('click');
              setCameraView('back');
            }}
            className={`px-2.5 py-1 font-mono text-[11px] font-bold rounded-sm transition-all ${
              cameraView === 'back'
                ? 'bg-brand-orange text-black'
                : 'text-cyber-300 hover:text-white hover:bg-cyber-800'
            }`}
          >
            REAR
          </button>
          <button
            onClick={() => {
              playSound('click');
              setCameraView('sleeve');
            }}
            className={`px-2.5 py-1 font-mono text-[11px] font-bold rounded-sm transition-all ${
              cameraView === 'sleeve'
                ? 'bg-brand-orange text-black'
                : 'text-cyber-300 hover:text-white hover:bg-cyber-800'
            }`}
          >
            SLEEVE
          </button>
          <button
            onClick={() => {
              playSound('click');
              setCameraView('detail');
            }}
            className={`px-2.5 py-1 font-mono text-[11px] font-bold rounded-sm transition-all ${
              cameraView === 'detail'
                ? 'bg-brand-orange text-black'
                : 'text-cyber-300 hover:text-white hover:bg-cyber-800'
            }`}
          >
            ZOOM
          </button>
        </div>

        {/* Auto Rotate Toggle */}
        <button
          onClick={() => {
            playSound('switch');
            setIsAutoRotate(!isAutoRotate);
          }}
          title="360° Auto-Rotate"
          className={`p-2 rounded-sm transition-all ${
            isAutoRotate
              ? 'bg-brand-orange text-black shadow-neon-orange-sm'
              : 'text-cyber-300 hover:text-white hover:bg-cyber-800'
          }`}
        >
          <RotateCw className={`w-3.5 h-3.5 ${isAutoRotate ? 'animate-spin' : ''}`} />
        </button>

        {/* Wireframe Mode Toggle */}
        <button
          onClick={() => {
            playSound('switch');
            setIsWireframe(!isWireframe);
          }}
          title="Toggle Wireframe / X-Ray"
          className={`p-2 rounded-sm transition-all ${
            isWireframe
              ? 'bg-brand-acid text-black font-bold'
              : 'text-cyber-300 hover:text-white hover:bg-cyber-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
        </button>

        {/* Lighting Atmosphere Button */}
        <button
          onClick={() => {
            playSound('click');
            setShowLightingMenu(!showLightingMenu);
          }}
          title="Studio Lighting & Rim Setup"
          className={`p-2 rounded-sm transition-all ${
            showLightingMenu
              ? 'bg-cyber-700 text-white'
              : 'text-cyber-300 hover:text-white hover:bg-cyber-800'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
        </button>

        {/* 3D Snapshot Tool */}
        <button
          onClick={handleSnapshot}
          title="Export 3D Render to PNG"
          className={`p-2 rounded-sm transition-all ${
            snapshotSuccess
              ? 'bg-emerald-500 text-black'
              : 'text-brand-orange hover:bg-brand-orange hover:text-black'
          }`}
        >
          {snapshotSuccess ? <Check className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Floating Studio Lighting & Rim Light Config Popup */}
      {showLightingMenu && (
        <div className="bg-cyber-900/95 backdrop-blur-md border border-cyber-700 p-4 rounded-sm shadow-2xl w-64 text-xs font-mono space-y-3 animate-fade-in">
          <div className="flex items-center justify-between border-b border-cyber-700 pb-1.5">
            <span className="text-white font-bold tracking-wider flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-brand-orange" />
              STUDIO RIG
            </span>
            <button
              onClick={() => setShowLightingMenu(false)}
              className="text-cyber-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Environment Presets */}
          <div>
            <div className="text-[10px] text-cyber-400 mb-1.5 uppercase">Atmosphere</div>
            <div className="grid grid-cols-2 gap-1.5">
              {LIGHTING_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => {
                    playSound('switch');
                    setLightingPreset(preset.id);
                    setAccentLight(preset.rimColor);
                  }}
                  className={`p-2 text-left rounded-sm border transition-all text-[10px] ${
                    lightingPreset === preset.id
                      ? 'border-brand-orange bg-brand-orange/10 text-white font-bold'
                      : 'border-cyber-750 bg-cyber-850 text-cyber-300 hover:border-cyber-600'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Neon Rim Accent Color Switcher */}
          <div>
            <div className="text-[10px] text-cyber-400 mb-1.5 uppercase">Neon Rim Accent Light</div>
            <div className="flex items-center space-x-2">
              {RIM_COLORS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    playSound('swatch');
                    setAccentLight(c.hex);
                  }}
                  title={c.name}
                  style={{ backgroundColor: c.hex }}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${
                    accentLight.toLowerCase() === c.hex.toLowerCase()
                      ? 'scale-125 border-white shadow-lg'
                      : 'border-transparent hover:scale-110 opacity-70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
