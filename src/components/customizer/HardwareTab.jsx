import React from 'react';
import { HARDWARE_FINISHES, DRAWSTRING_COLORS } from '../../data/customizerData';
import { formatPrice } from '../../utils/currency';
import { playSound } from '../../utils/audio';
import { Check, Shield } from 'lucide-react';

export function HardwareTab({
  selectedHardware,
  onSelectHardware,
  selectedDrawstring,
  onSelectDrawstring,
  currency,
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* ======================================================== */}
      {/* 1. METALLIC HARDWARE FINISH (AGLETS / ZIPPERS) */}
      {/* ======================================================== */}
      <div>
        <div className="font-mono text-[11px] text-brand-orange uppercase tracking-widest mb-1">
          STEP 04A // METALLURGY
        </div>
        <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
          Hardware & Aglet Finish
        </h3>
        <p className="text-xs text-cyber-400 mt-1">
          Solid CNC-machined metal hardware and cord aglet tips.
        </p>

        <div className="space-y-2.5 mt-3">
          {HARDWARE_FINISHES.map((hard) => {
            const isSelected = selectedHardware === hard.id;
            return (
              <div
                key={hard.id}
                onClick={() => {
                  playSound('switch');
                  onSelectHardware(hard.id);
                }}
                className={`p-3 border rounded-sm cursor-pointer transition-all ${
                  isSelected
                    ? 'border-brand-orange bg-cyber-850 shadow-neon-orange-sm'
                    : 'border-cyber-750 bg-cyber-900/80 hover:border-cyber-600 hover:bg-cyber-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span
                      className="w-4 h-4 rounded-full border border-cyber-600 shadow-inner"
                      style={{ backgroundColor: hard.hex }}
                    />
                    <span className="font-display font-bold text-sm text-white">
                      {hard.name}
                    </span>
                  </div>
                  <div className="font-mono text-xs font-bold text-cyber-200">
                    {hard.uplift > 0 ? `+${formatPrice(hard.uplift, currency)}` : 'STANDARD'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. DRAWSTRING CORD COLORWAY */}
      {/* ======================================================== */}
      <div className="pt-2 border-t border-cyber-700/60">
        <div className="font-mono text-[11px] text-brand-orange uppercase tracking-widest mb-1">
          STEP 04B // CORD ACCENTS
        </div>
        <h3 className="font-display font-black text-lg text-white uppercase tracking-wide">
          Drawstring Cord Color
        </h3>

        <div className="grid grid-cols-2 gap-2 mt-3">
          {DRAWSTRING_COLORS.map((cord) => {
            const isSelected = selectedDrawstring === cord.id;
            return (
              <button
                key={cord.id}
                onClick={() => {
                  playSound('swatch');
                  onSelectDrawstring(cord.id);
                }}
                className={`p-2.5 border rounded-sm text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'border-brand-orange bg-cyber-850 shadow-neon-orange-sm'
                    : 'border-cyber-750 bg-cyber-900/80 hover:border-cyber-600 hover:bg-cyber-850'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div
                    className="w-3.5 h-3.5 rounded-full border border-cyber-600"
                    style={{
                      backgroundColor: cord.hex === 'inherit' ? '#717196' : cord.hex,
                    }}
                  />
                  <span className="font-display font-bold text-xs text-white">
                    {cord.name}
                  </span>
                </div>
                {isSelected && <Check className="w-3 h-3 text-brand-orange" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
