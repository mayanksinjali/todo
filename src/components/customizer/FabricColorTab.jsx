import React, { useState } from 'react';
import { FABRICS, COLORWAYS } from '../../data/customizerData';
import { formatPrice } from '../../utils/currency';
import { playSound } from '../../utils/audio';
import { Check, Droplets, Flame, Weight, Pipette } from 'lucide-react';

export function FabricColorTab({
  selectedFabric,
  onSelectFabric,
  selectedColorway,
  colorwayHex,
  onSelectColorway,
  onSetCustomHex,
  currency,
}) {
  const [showColorPicker, setShowColorPicker] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ======================================================== */}
      {/* 1. FABRIC MATERIAL SELECTION */}
      {/* ======================================================== */}
      <div>
        <div className="font-mono text-[11px] text-brand-orange uppercase tracking-widest mb-1">
          STEP 02A // TEXTILE LAB
        </div>
        <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
          Fabric & Material Weight
        </h3>
        <p className="text-xs text-cyber-400 mt-1">
          High-performance tactical weaves and luxury heavyweight knits.
        </p>

        <div className="mt-3 space-y-2.5">
          {FABRICS.map((fab) => {
            const isSelected = selectedFabric === fab.id;
            return (
              <div
                key={fab.id}
                onClick={() => {
                  playSound('switch');
                  onSelectFabric(fab.id);
                }}
                className={`p-3.5 border rounded-sm cursor-pointer transition-all ${
                  isSelected
                    ? 'border-brand-orange bg-cyber-850 shadow-neon-orange-sm'
                    : 'border-cyber-750 bg-cyber-900/80 hover:border-cyber-600 hover:bg-cyber-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-display font-bold text-sm text-white">
                      {fab.name}
                    </span>
                    <span className="bg-cyber-750 text-cyber-300 text-[9px] font-mono px-1.5 py-0.5 rounded uppercase">
                      {fab.badge}
                    </span>
                  </div>
                  <div className="font-mono text-xs font-bold text-cyber-200">
                    {fab.priceUplift > 0 ? `+${formatPrice(fab.priceUplift, currency)}` : 'STANDARD'}
                  </div>
                </div>

                <p className="text-[11px] text-cyber-400 mt-1 line-clamp-2">
                  {fab.description}
                </p>

                {/* Tactile Metric Badges */}
                <div className="mt-2.5 pt-2 border-t border-cyber-700/50 flex items-center justify-between font-mono text-[10px] text-cyber-300">
                  <div className="flex items-center space-x-1">
                    <Weight className="w-3 h-3 text-brand-orange" />
                    <span>{fab.gsm}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Flame className="w-3 h-3 text-brand-acid" />
                    <span>WARMTH: {fab.warmth}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Droplets className="w-3 h-3 text-brand-cyan" />
                    <span>WATER: {fab.waterResist}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. COLORWAY SWATCHES & CUSTOM PICKER */}
      {/* ======================================================== */}
      <div className="pt-2 border-t border-cyber-700/60">
        <div className="flex items-center justify-between mb-1">
          <div className="font-mono text-[11px] text-brand-orange uppercase tracking-widest">
            STEP 02B // DYE LAB
          </div>
          <button
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="text-[10px] font-mono text-cyber-300 hover:text-white flex items-center gap-1 bg-cyber-800 px-2 py-0.5 rounded border border-cyber-700"
          >
            <Pipette className="w-3 h-3 text-brand-orange" />
            CUSTOM HEX
          </button>
        </div>

        <h3 className="font-display font-black text-lg text-white uppercase tracking-wide">
          Garment Colorway
        </h3>

        {/* Custom Colorpicker Input */}
        {showColorPicker && (
          <div className="my-3 p-3 bg-cyber-900 border border-brand-orange rounded-sm flex items-center justify-between animate-fade-in">
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={colorwayHex}
                onChange={(e) => onSetCustomHex(e.target.value)}
                className="w-9 h-9 rounded cursor-pointer bg-transparent border-0"
              />
              <div>
                <div className="text-[10px] text-cyber-400 font-mono">ACTIVE HEX CODE</div>
                <div className="font-mono font-bold text-white text-xs uppercase">{colorwayHex}</div>
              </div>
            </div>
            <button
              onClick={() => setShowColorPicker(false)}
              className="text-xs font-mono text-cyber-400 hover:text-white"
            >
              CLOSE
            </button>
          </div>
        )}

        {/* Colorway Swatch Grid */}
        <div className="grid grid-cols-2 gap-2 mt-3">
          {COLORWAYS.map((c) => {
            const isSelected = selectedColorway === c.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  playSound('swatch');
                  onSelectColorway(c.id, c.hex);
                }}
                className={`p-2 rounded-sm border flex items-center space-x-2.5 transition-all text-left group ${
                  isSelected
                    ? 'border-brand-orange bg-cyber-850 shadow-neon-orange-sm'
                    : 'border-cyber-750 bg-cyber-900/80 hover:border-cyber-600 hover:bg-cyber-850'
                }`}
              >
                <div
                  className="w-5 h-5 rounded-full border border-cyber-600 shadow-inner flex-shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: c.hex }}
                >
                  {isSelected && (
                    <Check className={`w-3 h-3 ${c.hex === '#EAEAEF' || c.hex === '#D2FF00' ? 'text-black' : 'text-white'}`} />
                  )}
                </div>
                <div className="overflow-hidden">
                  <div className="font-display font-bold text-xs text-white truncate">
                    {c.name}
                  </div>
                  <div className="font-mono text-[9px] text-cyber-400 truncate">
                    {c.tag}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
