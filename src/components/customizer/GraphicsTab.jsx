import React from 'react';
import { GRAPHIC_PRESETS, GRAPHIC_PLACEMENTS } from '../../data/customizerData';
import { formatPrice } from '../../utils/currency';
import { playSound } from '../../utils/audio';
import { Check, Type, Sparkles } from 'lucide-react';

const PRINT_COLORS = [
  { id: 'white', name: 'Chalk White', hex: '#FFFFFF' },
  { id: 'black', name: 'Pitch Black', hex: '#000000' },
  { id: 'orange', name: 'Hazard Orange', hex: '#FF5500' },
  { id: 'acid', name: 'Neon Volt', hex: '#D2FF00' },
  { id: 'cyan', name: 'Glitch Cyan', hex: '#00F0FF' },
];

export function GraphicsTab({
  selectedGraphic,
  onSelectGraphic,
  selectedPlacement,
  onSelectPlacement,
  printColor,
  onSelectPrintColor,
  customText,
  setCustomText,
  customSub,
  setCustomSub,
  currency,
  setCameraView,
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* ======================================================== */}
      {/* 1. GRAPHIC PLACEMENT SELECTION */}
      {/* ======================================================== */}
      <div>
        <div className="font-mono text-[11px] text-brand-orange uppercase tracking-widest mb-1">
          STEP 03A // TARGET ZONE
        </div>
        <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
          Graphic Placement
        </h3>
        <p className="text-xs text-cyber-400 mt-1">
          Position the screenprint decal on high-impact focal planes.
        </p>

        <div className="grid grid-cols-2 gap-2 mt-3">
          {GRAPHIC_PLACEMENTS.map((place) => {
            const isSelected = selectedPlacement === place.id;
            return (
              <button
                key={place.id}
                onClick={() => {
                  playSound('switch');
                  onSelectPlacement(place.id);
                  // Automatically pivot camera to view that placement!
                  if (place.id === 'back') setCameraView('back');
                  else if (place.id === 'sleeve') setCameraView('sleeve');
                  else setCameraView('front');
                }}
                className={`p-3 border rounded-sm text-left transition-all ${
                  isSelected
                    ? 'border-brand-orange bg-cyber-850 shadow-neon-orange-sm'
                    : 'border-cyber-750 bg-cyber-900/80 hover:border-cyber-600 hover:bg-cyber-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-display font-bold text-xs text-white">
                    {place.name}
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand-orange" />}
                </div>
                <div className="font-mono text-[10px] text-cyber-400 mt-0.5">
                  {place.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. GRAPHIC ARTWORK / SCREENPRINT CATALOG */}
      {/* ======================================================== */}
      <div className="pt-2 border-t border-cyber-700/60">
        <div className="font-mono text-[11px] text-brand-orange uppercase tracking-widest mb-1">
          STEP 03B // ARTWORK LAB
        </div>
        <h3 className="font-display font-black text-lg text-white uppercase tracking-wide">
          Screenprint Preset
        </h3>

        <div className="space-y-2.5 mt-3">
          {GRAPHIC_PRESETS.map((grp) => {
            const isSelected = selectedGraphic === grp.id;
            return (
              <div
                key={grp.id}
                onClick={() => {
                  playSound('switch');
                  onSelectGraphic(grp.id);
                }}
                className={`p-3 border rounded-sm cursor-pointer transition-all ${
                  isSelected
                    ? 'border-brand-orange bg-cyber-850 shadow-neon-orange-sm'
                    : 'border-cyber-750 bg-cyber-900/80 hover:border-cyber-600 hover:bg-cyber-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-display font-bold text-sm text-white">
                      {grp.name}
                    </span>
                    {grp.tag && (
                      <span className="bg-brand-orange/20 text-brand-orange text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">
                        {grp.tag}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-xs font-bold text-cyber-200">
                    {grp.priceUplift > 0 ? `+${formatPrice(grp.priceUplift, currency)}` : 'INCLUDED'}
                  </div>
                </div>
                <div className="font-mono text-[10px] text-cyber-400 mt-0.5">
                  {grp.subtitle}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. CUSTOM USER TEXT SCREENPRINT GENERATOR */}
      {/* ======================================================== */}
      {selectedGraphic === 'custom_text' && (
        <div className="p-3.5 bg-cyber-900 border border-brand-orange rounded-sm space-y-3 animate-fade-in">
          <div className="flex items-center space-x-2 text-brand-orange font-mono text-xs font-bold">
            <Type className="w-4 h-4" />
            <span>CUSTOM TEXT SCREENPRINT GENERATOR</span>
          </div>

          <div>
            <label className="block font-mono text-[10px] text-cyber-300 uppercase mb-1">
              Main Headline (Max 16 chars)
            </label>
            <input
              type="text"
              maxLength={16}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="YOUR BRAND / ALIAS"
              className="w-full bg-cyber-950 border border-cyber-700 text-white font-mono text-xs px-3 py-2 rounded-sm focus:outline-none focus:border-brand-orange uppercase"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] text-cyber-300 uppercase mb-1">
              Sub-Headline / Edition Tag
            </label>
            <input
              type="text"
              maxLength={24}
              value={customSub}
              onChange={(e) => setCustomSub(e.target.value)}
              placeholder="EST. 2099 // ZERO GRAVITY"
              className="w-full bg-cyber-950 border border-cyber-700 text-white font-mono text-xs px-3 py-2 rounded-sm focus:outline-none focus:border-brand-orange uppercase"
            />
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. PRINT INK COLOR */}
      {/* ======================================================== */}
      {selectedGraphic !== 'none' && (
        <div className="pt-2 border-t border-cyber-700/60">
          <div className="font-mono text-[10px] text-cyber-400 uppercase mb-2">
            Screenprint Ink Colorway
          </div>
          <div className="flex items-center space-x-3">
            {PRINT_COLORS.map((col) => {
              const isSelected = printColor.toLowerCase() === col.hex.toLowerCase();
              return (
                <button
                  key={col.id}
                  onClick={() => {
                    playSound('swatch');
                    onSelectPrintColor(col.hex);
                  }}
                  title={col.name}
                  style={{ backgroundColor: col.hex }}
                  className={`w-7 h-7 rounded-full border-2 transition-transform flex items-center justify-center ${
                    isSelected
                      ? 'scale-125 border-brand-orange shadow-md'
                      : 'border-cyber-600 hover:scale-110'
                  }`}
                >
                  {isSelected && (
                    <Check
                      className={`w-3.5 h-3.5 ${
                        col.hex === '#FFFFFF' || col.hex === '#D2FF00' || col.hex === '#00F0FF'
                          ? 'text-black'
                          : 'text-white'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
