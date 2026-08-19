import React from 'react';
import { 
  ShoppingBag, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { CURRENCIES, formatPrice } from '../../utils/currency';
import { QUICK_PRESETS } from '../../data/customizerData';
import { playSound } from '../../utils/audio';

export function Header({
  cartCount,
  cartTotal,
  currency,
  setCurrency,
  soundActive,
  setSoundActive,
  onOpenCart,
  onApplyPreset,
}) {
  return (
    <header className="sticky top-0 z-30 w-full bg-cyber-950/90 backdrop-blur-md border-b border-cyber-700/60 px-4 lg:px-8 py-3 flex items-center justify-between">
      {/* Brand Identity */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-brand-orange text-black font-mono font-black flex items-center justify-center text-lg tracking-tighter shadow-neon-orange-sm cyber-button-clip">
            ⚡
          </div>
          <div>
            <div className="font-display font-black text-lg sm:text-xl tracking-wider text-white flex items-center gap-1.5">
              <span>NEO</span>
              <span className="text-brand-orange">//</span>
              <span>THREADS</span>
            </div>
            <div className="font-mono text-[9px] text-cyber-400 tracking-widest hidden sm:block">
              CYBERNETIC STREETWEAR STUDIO // 2099
            </div>
          </div>
        </div>

        {/* Live Lab Status */}
        <div className="hidden xl:flex items-center space-x-2 bg-cyber-900/80 px-2.5 py-1 border border-cyber-700/50 rounded-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] text-cyber-300 tracking-widest uppercase">
            FABRIC_LAB: ONLINE
          </span>
        </div>
      </div>

      {/* Preset Quick Styles Dropdown */}
      <div className="hidden md:flex items-center space-x-2 bg-cyber-900/80 border border-cyber-700/80 p-1 rounded-sm">
        <span className="font-mono text-[10px] text-cyber-400 uppercase px-2 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-brand-orange" />
          PRESETS:
        </span>
        {QUICK_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => {
              playSound('switch');
              onApplyPreset(preset);
            }}
            className="px-2.5 py-1 font-mono text-[11px] text-cyber-200 hover:text-white hover:bg-cyber-800 transition-all border border-transparent hover:border-cyber-600 rounded-sm"
          >
            {preset.name.split('//')[1]?.trim() || preset.name}
          </button>
        ))}
      </div>

      {/* Right Controls: Currency, Audio, Cart */}
      <div className="flex items-center space-x-3">
        {/* Currency Switcher */}
        <div className="relative">
          <select
            value={currency}
            onChange={(e) => {
              playSound('click');
              setCurrency(e.target.value);
            }}
            className="bg-cyber-900 text-cyber-200 hover:text-white font-mono text-xs px-2.5 py-1.5 border border-cyber-700 rounded-sm focus:outline-none focus:border-brand-orange cursor-pointer appearance-none pr-7"
          >
            {Object.keys(CURRENCIES).map((curr) => (
              <option key={curr} value={curr} className="bg-cyber-900 text-white">
                {curr} ({CURRENCIES[curr].symbol})
              </option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 text-cyber-400 absolute right-2 top-2.5 pointer-events-none" />
        </div>

        {/* Audio Toggle */}
        <button
          onClick={() => {
            const next = !soundActive;
            setSoundActive(next);
            if (next) playSound('click');
          }}
          title={soundActive ? 'Mute Sound FX' : 'Enable Cyber Sound FX'}
          className={`p-2 border transition-all rounded-sm ${
            soundActive
              ? 'border-brand-orange/60 text-brand-orange bg-brand-orange/10'
              : 'border-cyber-700 text-cyber-400 hover:text-white bg-cyber-900'
          }`}
        >
          {soundActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Shopping Cart Drawer Trigger */}
        <button
          onClick={() => {
            playSound('click');
            onOpenCart();
          }}
          className="group relative flex items-center space-x-2.5 bg-brand-orange hover:bg-brand-orange-light text-black px-3.5 py-2 font-mono font-bold text-xs transition-all shadow-neon-orange-sm cyber-button-clip"
        >
          <ShoppingBag className="w-4 h-4 text-black group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline tracking-wider">BAG</span>
          <span className="bg-black text-brand-orange px-1.5 py-0.5 rounded text-[11px] font-black">
            {cartCount}
          </span>
          {cartCount > 0 && (
            <span className="hidden lg:inline text-black/80 font-normal">
              {formatPrice(cartTotal, currency)}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
