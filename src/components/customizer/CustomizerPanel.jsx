import React, { useState } from 'react';
import { SilhouetteTab } from './SilhouetteTab';
import { FabricColorTab } from './FabricColorTab';
import { GraphicsTab } from './GraphicsTab';
import { HardwareTab } from './HardwareTab';
import { SIZES } from '../../data/customizerData';
import { formatPrice } from '../../utils/currency';
import { playSound } from '../../utils/audio';
import { 
  ShoppingBag, 
  Ruler, 
  Layers, 
  Palette, 
  Image as ImageIcon, 
  Sliders, 
  Info,
  Check
} from 'lucide-react';

export function CustomizerPanel({
  customizerState,
  onUpdateState,
  currency,
  onAddToCart,
  onOpenFitGuide,
  setCameraView,
}) {
  const [activeTab, setActiveTab] = useState('fabric'); // default tab
  const [showPriceBreakdown, setShowPriceBreakdown] = useState(false);

  const tabs = [
    { id: 'silhouette', label: '01 // CUT', icon: Layers },
    { id: 'fabric', label: '02 // FABRIC', icon: Palette },
    { id: 'graphics', label: '03 // GRAPHICS', icon: ImageIcon },
    { id: 'hardware', label: '04 // HARDWARE', icon: Sliders },
  ];

  // Dynamic Price Calculation
  const basePrice = customizerState.silhouetteData?.basePrice ?? 180;
  const fabricUplift = customizerState.fabricData?.priceUplift ?? 0;
  const graphicUplift = customizerState.graphicData?.priceUplift ?? 0;
  const hardwareUplift = customizerState.hardwareData?.uplift ?? 0;
  const totalPrice = basePrice + fabricUplift + graphicUplift + hardwareUplift;

  return (
    <div className="w-full lg:w-[440px] xl:w-[480px] flex-shrink-0 bg-cyber-950/95 backdrop-blur-xl border-l border-cyber-700/80 flex flex-col h-full overflow-hidden select-none">
      {/* Tab Navigation Header */}
      <div className="grid grid-cols-4 bg-cyber-900 border-b border-cyber-700/80">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                playSound('click');
                setActiveTab(tab.id);
              }}
              className={`py-3 px-1 flex flex-col items-center justify-center border-b-2 transition-all font-mono text-[10px] sm:text-[11px] ${
                isActive
                  ? 'border-brand-orange text-brand-orange bg-cyber-850 font-bold'
                  : 'border-transparent text-cyber-400 hover:text-white hover:bg-cyber-850/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5 mb-1" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Area (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {activeTab === 'silhouette' && (
          <SilhouetteTab
            selectedSilhouette={customizerState.silhouette}
            onSelectSilhouette={(id) => onUpdateState({ silhouette: id })}
            currency={currency}
          />
        )}

        {activeTab === 'fabric' && (
          <FabricColorTab
            selectedFabric={customizerState.fabric}
            onSelectFabric={(id) => onUpdateState({ fabric: id })}
            selectedColorway={customizerState.colorway}
            colorwayHex={customizerState.colorwayHex}
            onSelectColorway={(id, hex) => onUpdateState({ colorway: id, colorwayHex: hex })}
            onSetCustomHex={(hex) => onUpdateState({ colorway: 'custom', colorwayHex: hex })}
            currency={currency}
          />
        )}

        {activeTab === 'graphics' && (
          <GraphicsTab
            selectedGraphic={customizerState.graphic}
            onSelectGraphic={(id) => onUpdateState({ graphic: id })}
            selectedPlacement={customizerState.graphicPlacement}
            onSelectPlacement={(id) => onUpdateState({ graphicPlacement: id })}
            printColor={customizerState.printColor}
            onSelectPrintColor={(col) => onUpdateState({ printColor: col })}
            customText={customizerState.customText}
            setCustomText={(txt) => onUpdateState({ customText: txt })}
            customSub={customizerState.customSub}
            setCustomSub={(sub) => onUpdateState({ customSub: sub })}
            currency={currency}
            setCameraView={setCameraView}
          />
        )}

        {activeTab === 'hardware' && (
          <HardwareTab
            selectedHardware={customizerState.hardware}
            onSelectHardware={(id) => onUpdateState({ hardware: id })}
            selectedDrawstring={customizerState.drawstringColor}
            onSelectDrawstring={(id) => onUpdateState({ drawstringColor: id })}
            currency={currency}
          />
        )}
      </div>

      {/* Bottom Sticky Action Console: Sizing, Price & Add To Bag */}
      <div className="p-4 bg-cyber-900 border-t border-cyber-700/80 space-y-3.5 shadow-2xl">
        {/* Size Selector Grid & Fit Guide */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-[11px] text-cyber-300 font-bold uppercase">
                SIZE ARCHITECTURE:
              </span>
              <span className="font-mono text-xs text-brand-orange font-black">
                {customizerState.size}
              </span>
            </div>
            <button
              onClick={() => {
                playSound('click');
                onOpenFitGuide();
              }}
              className="text-[10px] font-mono text-cyber-300 hover:text-white flex items-center gap-1 hover:underline"
            >
              <Ruler className="w-3 h-3 text-brand-orange" />
              FIT GUIDE & STATS
            </button>
          </div>

          <div className="grid grid-cols-6 gap-1.5">
            {SIZES.map((s) => {
              const isSelected = customizerState.size === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    playSound('click');
                    onUpdateState({ size: s.id });
                  }}
                  className={`py-2 rounded-sm border font-mono text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-brand-orange bg-brand-orange text-black shadow-neon-orange-sm'
                      : 'border-cyber-750 bg-cyber-950 text-cyber-300 hover:border-cyber-600 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Dynamic Price Engine & Breakdown */}
        <div className="pt-2 border-t border-cyber-750/70">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono text-cyber-400">ESTIMATED TOTAL:</span>
              <button
                onClick={() => setShowPriceBreakdown(!showPriceBreakdown)}
                className="text-cyber-400 hover:text-brand-orange transition-colors"
                title="View Price Calculation Breakdown"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="font-display font-black text-2xl text-white tracking-tight">
              {formatPrice(totalPrice, currency)}
            </div>
          </div>

          {/* Expanded Price Breakdown Tooltip Drawer */}
          {showPriceBreakdown && (
            <div className="my-2 p-2.5 bg-cyber-950 border border-cyber-700 rounded-sm font-mono text-[10px] space-y-1 animate-fade-in">
              <div className="flex justify-between text-cyber-300">
                <span>Base Garment ({customizerState.silhouetteData?.name}):</span>
                <span>{formatPrice(basePrice, currency)}</span>
              </div>
              {fabricUplift > 0 && (
                <div className="flex justify-between text-brand-orange">
                  <span>Fabric Upgrade ({customizerState.fabricData?.name}):</span>
                  <span>+{formatPrice(fabricUplift, currency)}</span>
                </div>
              )}
              {graphicUplift > 0 && (
                <div className="flex justify-between text-brand-acid">
                  <span>Screenprint Artwork ({customizerState.graphicData?.name}):</span>
                  <span>+{formatPrice(graphicUplift, currency)}</span>
                </div>
              )}
              {hardwareUplift > 0 && (
                <div className="flex justify-between text-brand-cyan">
                  <span>Hardware Upgrade ({customizerState.hardwareData?.name}):</span>
                  <span>+{formatPrice(hardwareUplift, currency)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* High Contrast Brutalist Add to Cart Action */}
        <button
          onClick={() => {
            playSound('cart');
            onAddToCart(totalPrice);
          }}
          className="w-full bg-brand-orange hover:bg-brand-orange-light text-black py-3.5 px-4 font-mono font-black text-sm tracking-wider flex items-center justify-center space-x-2 transition-all shadow-neon-orange hover:shadow-neon-orange-sm active:scale-[0.98] cyber-button-clip"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>ADD TO BAG // {formatPrice(totalPrice, currency)}</span>
        </button>
      </div>
    </div>
  );
}
