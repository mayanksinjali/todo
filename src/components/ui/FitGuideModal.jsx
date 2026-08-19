import React, { useState } from 'react';
import { SIZES } from '../../data/customizerData';
import { playSound } from '../../utils/audio';
import { X, Ruler, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

export function FitGuideModal({ isOpen, onClose, onSelectSize, currentSize }) {
  const [height, setHeight] = useState(178); // cm
  const [weight, setWeight] = useState(72);  // kg
  const [unitSystem, setUnitSystem] = useState('metric'); // metric vs imperial

  if (!isOpen) return null;

  // Simple sizing recommendation formula
  const getRecommendedSize = () => {
    const h = unitSystem === 'metric' ? height : height * 2.54;
    const w = unitSystem === 'metric' ? weight : weight * 0.453592;

    if (h < 165 || w < 55) return 'XS';
    if (h < 172 || w < 65) return 'S';
    if (h < 180 || w < 78) return 'M';
    if (h < 188 || w < 90) return 'L';
    if (h < 195 || w < 105) return 'XL';
    return 'XXL';
  };

  const recSize = getRecommendedSize();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-cyber-900 border border-cyber-700 w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 bg-cyber-950 border-b border-cyber-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Ruler className="w-5 h-5 text-brand-orange" />
            <div>
              <h3 className="font-display font-black text-lg text-white tracking-wide uppercase">
                STREETWEAR FIT & DIMENSIONS GUIDE
              </h3>
              <p className="font-mono text-[10px] text-cyber-400">
                PROPORTIONAL ARCHITECTURE // TRUE-TO-OVERSIZE
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="p-1 text-cyber-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-5 overflow-y-auto space-y-6 text-xs">
          {/* Smart Fit Calculator Widget */}
          <div className="bg-cyber-950/80 border border-brand-orange/40 p-4 rounded-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1.5 text-brand-orange font-mono font-bold text-xs uppercase">
                <Sparkles className="w-4 h-4" />
                <span>AI FIT CALCULATOR</span>
              </div>
              <div className="flex items-center space-x-1 bg-cyber-900 border border-cyber-700 p-0.5 rounded text-[10px] font-mono">
                <button
                  onClick={() => setUnitSystem('metric')}
                  className={`px-2 py-0.5 rounded ${unitSystem === 'metric' ? 'bg-brand-orange text-black font-bold' : 'text-cyber-400'}`}
                >
                  CM / KG
                </button>
                <button
                  onClick={() => setUnitSystem('imperial')}
                  className={`px-2 py-0.5 rounded ${unitSystem === 'imperial' ? 'bg-brand-orange text-black font-bold' : 'text-cyber-400'}`}
                >
                  IN / LBS
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] text-cyber-300 uppercase mb-1">
                  Height ({unitSystem === 'metric' ? 'cm' : 'inches'}): {height}
                </label>
                <input
                  type="range"
                  min={unitSystem === 'metric' ? 150 : 59}
                  max={unitSystem === 'metric' ? 210 : 83}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-brand-orange cursor-pointer"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] text-cyber-300 uppercase mb-1">
                  Weight ({unitSystem === 'metric' ? 'kg' : 'lbs'}): {weight}
                </label>
                <input
                  type="range"
                  min={unitSystem === 'metric' ? 45 : 100}
                  max={unitSystem === 'metric' ? 130 : 285}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-brand-orange cursor-pointer"
                />
              </div>
            </div>

            {/* Recommended Size Output Banner */}
            <div className="mt-4 pt-3 border-t border-cyber-700/60 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-cyber-400 font-mono">RECOMMENDED STREETWEAR FIT:</div>
                <div className="font-display font-black text-xl text-brand-orange flex items-center gap-2">
                  <span>SIZE {recSize}</span>
                  <span className="text-xs font-mono font-normal text-white">
                    — {SIZES.find(s => s.id === recSize)?.fit}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  playSound('checkout');
                  onSelectSize(recSize);
                  onClose();
                }}
                className="bg-brand-orange hover:bg-brand-orange-light text-black font-mono font-bold px-3 py-1.5 text-xs rounded-sm transition-all"
              >
                APPLY SIZE {recSize}
              </button>
            </div>
          </div>

          {/* Size Dimension Specs Table */}
          <div>
            <h4 className="font-mono text-xs text-white font-bold uppercase mb-2">
              Garment Dimensions (Inches)
            </h4>
            <div className="border border-cyber-700 rounded-sm overflow-hidden font-mono text-xs">
              <table className="w-full text-left">
                <thead className="bg-cyber-950 text-cyber-400 text-[10px] border-b border-cyber-700">
                  <tr>
                    <th className="p-2.5">SIZE</th>
                    <th className="p-2.5">CHEST PIT-TO-PIT</th>
                    <th className="p-2.5">BODY LENGTH</th>
                    <th className="p-2.5">FIT PROFILE</th>
                    <th className="p-2.5 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyber-750">
                  {SIZES.map((s) => (
                    <tr
                      key={s.id}
                      className={`hover:bg-cyber-850 transition-colors ${
                        currentSize === s.id ? 'bg-brand-orange/10 font-bold text-brand-orange' : 'text-cyber-200'
                      }`}
                    >
                      <td className="p-2.5 font-bold">{s.label}</td>
                      <td className="p-2.5">{s.chest}</td>
                      <td className="p-2.5">{s.length}</td>
                      <td className="p-2.5 text-[11px] text-cyber-300">{s.fit}</td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => {
                            playSound('click');
                            onSelectSize(s.id);
                            onClose();
                          }}
                          className="text-[10px] text-brand-orange hover:underline uppercase"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Drape Notes */}
          <div className="bg-cyber-950 p-3 rounded-sm border border-cyber-700/60 font-mono text-[11px] text-cyber-400 space-y-1">
            <div className="text-white font-bold uppercase flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange" />
              STYLING & DRAPE DIRECTIVE
            </div>
            <p>
              • All garments are cut with a wide boxy torso and drop-shoulder sleeve seams.
            </p>
            <p>
              • If you prefer a traditional standard fit, consider sizing down one size. For an extreme runway oversized silhouette, stay true to size.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
