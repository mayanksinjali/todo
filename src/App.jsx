import React, { useState, useMemo, useRef } from 'react';
import { Header } from './components/ui/Header';
import { ViewportToolbar } from './components/ui/ViewportToolbar';
import { StreetwearCanvas } from './components/canvas/StreetwearCanvas';
import { CustomizerPanel } from './components/customizer/CustomizerPanel';
import { FitGuideModal } from './components/ui/FitGuideModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/cart/CheckoutModal';
import { 
  SILHOUETTES, 
  FABRICS, 
  COLORWAYS, 
  GRAPHIC_PRESETS, 
  GRAPHIC_PLACEMENTS, 
  HARDWARE_FINISHES, 
  SIZES,
  QUICK_PRESETS
} from './data/customizerData';
import { toggleSound, playSound } from './utils/audio';

export default function App() {
  // --- 1. Customizer State ---
  const [customizerState, setCustomizerState] = useState({
    silhouette: 'hoodie',
    fabric: 'cotton',
    colorway: 'onyx',
    colorwayHex: '#111215',
    graphic: 'tokyo_2099',
    graphicPlacement: 'chest',
    printColor: '#FFFFFF',
    customText: 'NEO-TOKYO',
    customSub: 'EST. 2099 // LEVEL 09',
    hardware: 'stealth',
    drawstringColor: 'match',
    size: 'M',
    lightingPreset: 'darkroom',
    accentLight: '#FF5500',
  });

  // Hydrated full data objects
  const hydratedState = useMemo(() => {
    const silObj = SILHOUETTES.find((s) => s.id === customizerState.silhouette) || SILHOUETTES[0];
    const fabObj = FABRICS.find((f) => f.id === customizerState.fabric) || FABRICS[0];
    const grpObj = GRAPHIC_PRESETS.find((g) => g.id === customizerState.graphic) || GRAPHIC_PRESETS[0];
    const hrdObj = HARDWARE_FINISHES.find((h) => h.id === customizerState.hardware) || HARDWARE_FINISHES[0];

    return {
      ...customizerState,
      silhouetteData: silObj,
      fabricData: fabObj,
      graphicData: grpObj,
      hardwareData: hrdObj,
    };
  }, [customizerState]);

  // Partial update helper
  const handleUpdateCustomizer = (updates) => {
    setCustomizerState((prev) => ({ ...prev, ...updates }));
  };

  // --- 2. 3D Viewport Controls State ---
  const [cameraView, setCameraView] = useState('front');
  const [isAutoRotate, setIsAutoRotate] = useState(false);
  const [isWireframe, setIsWireframe] = useState(false);
  const canvasContainerRef = useRef(null);

  // --- 3. App Settings & Audio ---
  const [currency, setCurrency] = useState('USD');
  const [soundActive, setSoundActive] = useState(true);

  const handleSoundToggle = (enabled) => {
    setSoundActive(enabled);
    toggleSound(enabled);
  };

  // --- 4. Shopping Cart & Checkout State ---
  const [cartItems, setCartItems] = useState([
    {
      id: 'initial_cart_item_1',
      silhouette: 'hoodie',
      silhouetteName: 'Oversized Boxy Hoodie',
      fabric: 'cotton',
      fabricName: '500GSM French Terry',
      gsm: '500 GSM',
      colorway: 'onyx',
      colorwayName: 'Cyber Onyx',
      colorwayHex: '#111215',
      graphic: 'tokyo_2099',
      graphicName: 'NEO-TOKYO // 2099',
      graphicPlacement: 'chest',
      hardware: 'stealth',
      hardwareName: 'Stealth Matte Black',
      size: 'L',
      quantity: 1,
      unitPrice: 200,
    }
  ]);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutSummary, setCheckoutSummary] = useState({
    subtotal: 200,
    discountAmount: 0,
    shippingCost: 0,
    grandTotal: 200,
  });

  // --- 5. Modals ---
  const [isFitGuideOpen, setIsFitGuideOpen] = useState(false);

  // Add customized item to cart
  const handleAddToCart = (totalCalculatedPrice) => {
    const newItem = {
      id: `cart_item_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      silhouette: hydratedState.silhouette,
      silhouetteName: hydratedState.silhouetteData.name,
      fabric: hydratedState.fabric,
      fabricName: hydratedState.fabricData.name,
      gsm: hydratedState.fabricData.gsm,
      colorway: hydratedState.colorway,
      colorwayName: COLORWAYS.find((c) => c.id === hydratedState.colorway)?.name || 'Custom Hex',
      colorwayHex: hydratedState.colorwayHex,
      graphic: hydratedState.graphic,
      graphicName: hydratedState.graphicData.name,
      graphicPlacement: hydratedState.graphicPlacement,
      hardware: hydratedState.hardware,
      hardwareName: hydratedState.hardwareData.name,
      size: hydratedState.size,
      quantity: 1,
      unitPrice: totalCalculatedPrice,
    };

    setCartItems((prev) => [newItem, ...prev]);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenCheckout = (summary) => {
    setCheckoutSummary(summary);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setAppliedPromo('');
  };

  // Apply 1-Click Quick Preset
  const handleApplyPreset = (preset) => {
    const colObj = COLORWAYS.find((c) => c.id === preset.colorway) || COLORWAYS[0];
    setCustomizerState((prev) => ({
      ...prev,
      silhouette: preset.silhouette,
      fabric: preset.fabric,
      colorway: preset.colorway,
      colorwayHex: colObj.hex,
      graphic: preset.graphic,
      graphicPlacement: preset.placement,
      hardware: preset.hardware,
      drawstringColor: preset.drawstring,
      accentLight: preset.accentLight,
      lightingPreset: preset.lightingPreset,
    }));

    if (preset.placement === 'back') {
      setCameraView('back');
    } else {
      setCameraView('front');
    }
  };

  // Total cart stats for Header
  const totalCartCount = cartItems.reduce((acc, it) => acc + it.quantity, 0);
  const totalCartValue = cartItems.reduce((acc, it) => acc + it.unitPrice * it.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-cyber-950 text-cyber-100 selection:bg-brand-orange selection:text-white">
      {/* 1. Industrial Header Bar */}
      <Header
        cartCount={totalCartCount}
        cartTotal={totalCartValue}
        currency={currency}
        setCurrency={setCurrency}
        soundActive={soundActive}
        setSoundActive={handleSoundToggle}
        onOpenCart={() => setIsCartOpen(true)}
        onApplyPreset={handleApplyPreset}
      />

      {/* 2. Main Studio Split Screen Viewport & Customizer Panel */}
      <main className="flex-1 flex flex-col lg:flex-row relative overflow-hidden">
        {/* Left Side: Dynamic 3D Viewport */}
        <section className="flex-1 relative w-full h-[55vh] lg:h-[calc(100vh-61px)] min-h-[480px]">
          {/* Floating Viewport Controls */}
          <ViewportToolbar
            cameraView={cameraView}
            setCameraView={setCameraView}
            isAutoRotate={isAutoRotate}
            setIsAutoRotate={setIsAutoRotate}
            isWireframe={isWireframe}
            setIsWireframe={setIsWireframe}
            lightingPreset={customizerState.lightingPreset}
            setLightingPreset={(presetId) => handleUpdateCustomizer({ lightingPreset: presetId })}
            accentLight={customizerState.accentLight}
            setAccentLight={(hex) => handleUpdateCustomizer({ accentLight: hex })}
            canvasRef={canvasContainerRef}
          />

          {/* 3D WebGL Canvas */}
          <StreetwearCanvas
            customizerState={hydratedState}
            isAutoRotate={isAutoRotate}
            isWireframe={isWireframe}
            cameraView={cameraView}
            canvasRef={canvasContainerRef}
          />
        </section>

        {/* Right Side: Functional Customizer Station Sidebar */}
        <section className="w-full lg:w-auto h-auto lg:h-[calc(100vh-61px)] flex-shrink-0 z-10">
          <CustomizerPanel
            customizerState={hydratedState}
            onUpdateState={handleUpdateCustomizer}
            currency={currency}
            onAddToCart={handleAddToCart}
            onOpenFitGuide={() => setIsFitGuideOpen(true)}
            setCameraView={setCameraView}
          />
        </section>
      </main>

      {/* 3. Interactive Fit Guide Modal */}
      <FitGuideModal
        isOpen={isFitGuideOpen}
        onClose={() => setIsFitGuideOpen(false)}
        onSelectSize={(sizeId) => handleUpdateCustomizer({ size: sizeId })}
        currentSize={customizerState.size}
      />

      {/* 4. Sliding Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        currency={currency}
        onOpenCheckout={handleOpenCheckout}
        appliedPromo={appliedPromo}
        setAppliedPromo={setAppliedPromo}
      />

      {/* 5. Modern Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        checkoutData={checkoutSummary}
        cartItems={cartItems}
        currency={currency}
        onOrderComplete={handleOrderComplete}
      />
    </div>
  );
}
