import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { formatPrice } from '../../utils/currency';
import { playSound } from '../../utils/audio';
import { 
  X, 
  ShieldCheck, 
  CreditCard, 
  CheckCircle2, 
  QrCode, 
  Sparkles,
  ArrowRight,
  Download,
  ShoppingBag
} from 'lucide-react';

export function CheckoutModal({
  isOpen,
  onClose,
  checkoutData,
  cartItems,
  currency,
  onOrderComplete,
}) {
  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [formData, setFormData] = useState({
    name: 'Alex Vance',
    email: 'alex.vance@neothreads.io',
    address: 'Shibuya Crossing District 04, Tokyo',
    paymentMethod: 'card',
    cardNumber: '•••• •••• •••• 9048',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const handlePay = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    playSound('switch');

    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `NEO-TX-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setStep('success');
      playSound('checkout');

      // Confetti celebration
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#FF5500', '#D2FF00', '#00F0FF', '#FFFFFF'],
        });
      } catch {
        // Fallback if confetti is blocked
      }
    }, 1200);
  };

  const handleFinish = () => {
    onOrderComplete();
    onClose();
    setStep('form');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none animate-fade-in">
      <div className="bg-cyber-900 border border-cyber-700 w-full max-w-xl rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="p-4 bg-cyber-950 border-b border-cyber-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-brand-orange" />
            <div>
              <h3 className="font-display font-black text-lg text-white tracking-wide uppercase">
                {step === 'form' ? 'SECURE ENCRYPTED CHECKOUT' : 'ORDER CONFIRMED // MANIFEST'}
              </h3>
              <p className="font-mono text-[10px] text-cyber-400">
                SSL 256-BIT // ZERO-KNOWLEDGE PROOF PROTOCOL
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="p-1 text-cyber-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs font-mono">
          {step === 'form' ? (
            <form onSubmit={handlePay} className="space-y-4">
              {/* Order Manifest Summary */}
              <div className="p-3 bg-cyber-950 border border-cyber-750 rounded-sm space-y-1.5">
                <div className="text-[10px] text-cyber-400 font-bold uppercase">ORDER SUMMARY</div>
                <div className="flex justify-between text-cyber-200">
                  <span>Custom Garments ({cartItems.reduce((a, b) => a + b.quantity, 0)} items):</span>
                  <span>{formatPrice(checkoutData.subtotal, currency)}</span>
                </div>
                {checkoutData.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount applied:</span>
                    <span>-{formatPrice(checkoutData.discountAmount, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-cyber-200">
                  <span>Express Global Shipping:</span>
                  <span>{checkoutData.shippingCost === 0 ? 'FREE' : formatPrice(checkoutData.shippingCost, currency)}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-sm border-t border-cyber-750 pt-2 font-display">
                  <span>TOTAL AMOUNT:</span>
                  <span className="text-brand-orange font-mono text-base">
                    {formatPrice(checkoutData.grandTotal, currency)}
                  </span>
                </div>
              </div>

              {/* Shipping Information */}
              <div className="space-y-3">
                <div className="text-white font-bold text-xs uppercase flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-brand-orange rounded-full" />
                  SHIPPING DISPATCH DESTINATION
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-cyber-400 mb-1">RECIPIENT NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-cyber-950 border border-cyber-750 text-white p-2 rounded-sm focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-cyber-400 mb-1">SECURE EMAIL</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-cyber-950 border border-cyber-750 text-white p-2 rounded-sm focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-cyber-400 mb-1">GLOBAL DISPATCH ADDRESS</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-cyber-950 border border-cyber-750 text-white p-2 rounded-sm focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-3 pt-2 border-t border-cyber-750">
                <div className="text-white font-bold text-xs uppercase flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-brand-acid rounded-full" />
                  PAYMENT GATEWAY
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'card', name: 'CREDIT CARD', icon: '💳' },
                    { id: 'crypto', name: 'CRYPTO / ETH', icon: '⚡' },
                    { id: 'apple', name: 'CYBER PAY', icon: '' },
                  ].map((pay) => (
                    <button
                      type="button"
                      key={pay.id}
                      onClick={() => setFormData({ ...formData, paymentMethod: pay.id })}
                      className={`p-2 border rounded-sm text-center transition-all ${
                        formData.paymentMethod === pay.id
                          ? 'border-brand-orange bg-brand-orange/10 text-white font-bold'
                          : 'border-cyber-750 bg-cyber-950 text-cyber-400'
                      }`}
                    >
                      <div className="text-sm mb-0.5">{pay.icon}</div>
                      <div className="text-[10px]">{pay.name}</div>
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-[10px] text-cyber-400 mb-1">CARD NUMBER / WALLET ADDRESS</label>
                  <input
                    type="text"
                    required
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="w-full bg-cyber-950 border border-cyber-750 text-white p-2 rounded-sm focus:outline-none focus:border-brand-orange font-mono"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-brand-orange hover:bg-brand-orange-light disabled:opacity-50 text-black py-3.5 px-4 font-mono font-black text-sm tracking-wider flex items-center justify-center space-x-2 transition-all shadow-neon-orange cyber-button-clip"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    AUTHORIZING PROTOCOL...
                  </span>
                ) : (
                  <span>AUTHORIZE PAYMENT // {formatPrice(checkoutData.grandTotal, currency)}</span>
                )}
              </button>
            </form>
          ) : (
            /* Success Receipt Screen */
            <div className="py-6 flex flex-col items-center text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-brand-orange/20 border-2 border-brand-orange flex items-center justify-center text-brand-orange shadow-neon-orange">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <div className="font-mono text-xs text-brand-orange tracking-widest font-bold uppercase">
                  TRANSACTION CONFIRMED
                </div>
                <h3 className="font-display font-black text-2xl text-white mt-1">
                  FABRICATION QUEUED
                </h3>
                <p className="text-cyber-400 font-mono text-xs mt-1">
                  Your bespoke pieces have been queued into the automated textile fabrication line.
                </p>
              </div>

              {/* Receipt Manifest Card */}
              <div className="w-full bg-cyber-950 border border-cyber-750 p-4 rounded-sm text-left space-y-2 font-mono text-xs">
                <div className="flex justify-between border-b border-cyber-800 pb-2">
                  <span className="text-cyber-400">MANIFEST ID:</span>
                  <span className="text-brand-orange font-bold">{orderId}</span>
                </div>
                <div className="flex justify-between text-cyber-300">
                  <span className="text-cyber-400">DISPATCH TO:</span>
                  <span>{formData.name}</span>
                </div>
                <div className="flex justify-between text-cyber-300">
                  <span className="text-cyber-400">LOCATION:</span>
                  <span className="truncate max-w-xs">{formData.address}</span>
                </div>
                <div className="flex justify-between text-cyber-300">
                  <span className="text-cyber-400">ESTIMATED PRODUCTION:</span>
                  <span className="text-emerald-400 font-bold">2-4 BUSINESS DAYS</span>
                </div>
                <div className="flex justify-between border-t border-cyber-800 pt-2 text-white font-bold">
                  <span>AMOUNT CHARGED:</span>
                  <span className="text-brand-orange">{formatPrice(checkoutData.grandTotal, currency)}</span>
                </div>
              </div>

              <button
                onClick={handleFinish}
                className="w-full bg-brand-orange hover:bg-brand-orange-light text-black py-3 px-4 font-mono font-black text-xs tracking-wider cyber-button-clip"
              >
                RETURN TO CUSTOMIZER STUDIO
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
