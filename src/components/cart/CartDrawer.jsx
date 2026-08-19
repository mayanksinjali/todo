import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Tag, 
  Truck, 
  ArrowRight, 
  Check,
  ShieldCheck
} from 'lucide-react';
import { formatPrice } from '../../utils/currency';
import { playSound } from '../../utils/audio';

const FREE_SHIPPING_THRESHOLD = 250;

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  currency,
  onOpenCheckout,
  appliedPromo,
  setAppliedPromo,
}) {
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  // Subtotal calculation
  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedPromo === 'NEO20') {
    discountAmount = subtotal * 0.20;
  } else if (appliedPromo === 'CYBER50') {
    discountAmount = 50;
  }

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || appliedPromo === 'FREESHIP' || subtotal === 0 ? 0 : 25;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyPromo = () => {
    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'NEO20' || code === 'CYBER50' || code === 'FREESHIP') {
      playSound('checkout');
      setAppliedPromo(code);
      setPromoError('');
    } else {
      playSound('click');
      setPromoError('INVALID PROTOCOL CODE (TRY: NEO20)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none animate-fade-in">
      {/* Backdrop */}
      <div 
        onClick={() => {
          playSound('click');
          onClose();
        }}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-in Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cyber-950 border-l border-cyber-700/90 shadow-2xl flex flex-col animate-slide-left">
          {/* Drawer Header */}
          <div className="p-4 bg-cyber-900 border-b border-cyber-700 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-brand-orange" />
              <div>
                <h3 className="font-display font-black text-lg text-white uppercase tracking-wider">
                  SHOPPING BAG // MANIFEST
                </h3>
                <p className="font-mono text-[10px] text-cyber-400">
                  {cartItems.length} {cartItems.length === 1 ? 'ITEM' : 'ITEMS'} CONFIGURED
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                playSound('click');
                onClose();
              }}
              className="p-1.5 text-cyber-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="px-4 py-2.5 bg-cyber-900/60 border-b border-cyber-750 font-mono text-[11px]">
            <div className="flex items-center justify-between text-cyber-300 mb-1">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-brand-orange" />
                {amountToFreeShipping === 0 ? (
                  <span className="text-emerald-400 font-bold">QUALIFIED FOR FREE EXPRESS DISPATCH</span>
                ) : (
                  <span>
                    ADD <strong className="text-white">{formatPrice(amountToFreeShipping, currency)}</strong> FOR FREE SHIPPING
                  </span>
                )}
              </span>
              <span className="text-[10px] text-cyber-400">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-1 bg-cyber-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-orange to-brand-acid transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-full bg-cyber-900 border border-cyber-750 flex items-center justify-center text-cyber-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="font-display font-bold text-lg text-white">YOUR BAG IS EMPTY</div>
                <p className="font-mono text-xs text-cyber-400 max-w-xs">
                  Configure your bespoke 3D streetwear piece in the customizer station and add it to your bag.
                </p>
                <button
                  onClick={() => {
                    playSound('click');
                    onClose();
                  }}
                  className="mt-2 px-4 py-2 bg-brand-orange text-black font-mono font-bold text-xs cyber-button-clip"
                >
                  START CUSTOMIZING
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-cyber-900/90 border border-cyber-750 rounded-sm space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      {/* Color Preview Swatch */}
                      <div
                        className="w-10 h-10 rounded-sm border border-cyber-600 flex-shrink-0 shadow-inner flex items-center justify-center font-mono text-[9px] font-bold text-white/70"
                        style={{ backgroundColor: item.colorwayHex }}
                      >
                        {item.size}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-white">
                          {item.silhouetteName}
                        </h4>
                        <div className="font-mono text-[10px] text-brand-orange">
                          {item.fabricName} // {item.gsm}
                        </div>
                      </div>
                    </div>

                    <div className="font-mono font-bold text-sm text-white">
                      {formatPrice(item.unitPrice * item.quantity, currency)}
                    </div>
                  </div>

                  {/* Configuration Tag Badges */}
                  <div className="grid grid-cols-2 gap-1 font-mono text-[10px] text-cyber-400 bg-cyber-950 p-2 rounded-sm border border-cyber-800">
                    <div>COLOR: <span className="text-white">{item.colorwayName}</span></div>
                    <div>SIZE: <span className="text-brand-orange font-bold">{item.size}</span></div>
                    <div>PRINT: <span className="text-white truncate">{item.graphicName}</span></div>
                    <div>HARDWARE: <span className="text-white">{item.hardwareName}</span></div>
                  </div>

                  {/* Quantity and Remove Row */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center space-x-2 bg-cyber-950 border border-cyber-700 rounded-sm p-0.5">
                      <button
                        onClick={() => {
                          playSound('click');
                          onUpdateQty(item.id, item.quantity - 1);
                        }}
                        className="p-1 text-cyber-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-xs font-bold text-white px-2">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => {
                          playSound('click');
                          onUpdateQty(item.id, item.quantity + 1);
                        }}
                        className="p-1 text-cyber-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        playSound('click');
                        onRemoveItem(item.id);
                      }}
                      className="text-cyber-400 hover:text-brand-blood text-xs font-mono flex items-center gap-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>REMOVE</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer: Promo Code & Checkout Trigger */}
          {cartItems.length > 0 && (
            <div className="p-4 bg-cyber-900 border-t border-cyber-700/90 space-y-3.5 shadow-2xl">
              {/* Promo Code Input */}
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="PROMO CODE (e.g. NEO20)"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      className="w-full bg-cyber-950 border border-cyber-700 text-white font-mono text-xs px-3 py-2 rounded-sm focus:outline-none focus:border-brand-orange uppercase"
                    />
                    <Tag className="w-3.5 h-3.5 text-cyber-500 absolute right-2.5 top-2.5" />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="px-3 py-2 bg-cyber-800 hover:bg-cyber-750 text-white font-mono text-xs font-bold border border-cyber-600 rounded-sm"
                  >
                    APPLY
                  </button>
                </div>
                {promoError && (
                  <div className="font-mono text-[10px] text-brand-blood">{promoError}</div>
                )}
                {appliedPromo && (
                  <div className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    APPLIED: [{appliedPromo}] (-{appliedPromo === 'NEO20' ? '20%' : appliedPromo})
                  </div>
                )}
              </div>

              {/* Financial Calculation Summary */}
              <div className="space-y-1.5 font-mono text-xs border-t border-cyber-750 pt-2.5">
                <div className="flex justify-between text-cyber-400">
                  <span>SUBTOTAL:</span>
                  <span>{formatPrice(subtotal, currency)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>DISCOUNT ({appliedPromo}):</span>
                    <span>-{formatPrice(discountAmount, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-cyber-400">
                  <span>EXPRESS DISPATCH:</span>
                  <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost, currency)}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-sm border-t border-cyber-750 pt-2">
                  <span className="font-display uppercase tracking-wider">TOTAL DUE:</span>
                  <span className="text-brand-orange font-mono text-base">
                    {formatPrice(grandTotal, currency)}
                  </span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                onClick={() => {
                  playSound('checkout');
                  onOpenCheckout({ subtotal, discountAmount, shippingCost, grandTotal });
                }}
                className="w-full bg-brand-orange hover:bg-brand-orange-light text-black py-3.5 px-4 font-mono font-black text-sm tracking-wider flex items-center justify-center space-x-2 transition-all shadow-neon-orange cyber-button-clip"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
