import React from 'react';
import { SILHOUETTES } from '../../data/customizerData';
import { formatPrice } from '../../utils/currency';
import { playSound } from '../../utils/audio';
import { Check, ShieldCheck, Shirt } from 'lucide-react';

export function SilhouetteTab({
  selectedSilhouette,
  onSelectSilhouette,
  currency,
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="font-mono text-[11px] text-brand-orange uppercase tracking-widest mb-1">
          STEP 01 // FOUNDATION
        </div>
        <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
          Select Garment Silhouette
        </h3>
        <p className="text-xs text-cyber-400 mt-1">
          Engineered architectural cuts tailored for futuristic streetwear proportions.
        </p>
      </div>

      {/* Silhouette Cards */}
      <div className="space-y-3">
        {SILHOUETTES.map((sil) => {
          const isSelected = selectedSilhouette === sil.id;
          return (
            <div
              key={sil.id}
              onClick={() => {
                playSound('switch');
                onSelectSilhouette(sil.id);
              }}
              className={`p-4 border transition-all cursor-pointer rounded-sm relative overflow-hidden group ${
                isSelected
                  ? 'border-brand-orange bg-cyber-850 shadow-neon-orange-sm'
                  : 'border-cyber-750 bg-cyber-900/80 hover:border-cyber-600 hover:bg-cyber-850'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 w-8 h-8 bg-brand-orange flex items-center justify-center text-black font-bold cyber-button-clip">
                  <Check className="w-4 h-4" />
                </div>
              )}

              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-cyber-400 group-hover:text-brand-orange">
                      [{sil.id.toUpperCase()}]
                    </span>
                    <h4 className="font-display font-bold text-base text-white">
                      {sil.name}
                    </h4>
                  </div>
                  <p className="text-xs text-cyber-300 font-mono mt-0.5">
                    {sil.tagline}
                  </p>
                </div>
                <div className="font-mono font-bold text-sm text-white pr-4">
                  {formatPrice(sil.basePrice, currency)}
                </div>
              </div>

              {/* Bullet Features */}
              <div className="mt-3 pt-3 border-t border-cyber-700/60 grid grid-cols-2 gap-1.5">
                {sil.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-1.5 text-[10px] text-cyber-300 font-mono">
                    <span className="w-1 h-1 bg-brand-orange rounded-full" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
