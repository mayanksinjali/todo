export const SILHOUETTES = [
  {
    id: 'hoodie',
    name: 'Oversized Boxy Hoodie',
    tagline: '500GSM Drop-Shoulder Relaxed Cut',
    basePrice: 180,
    features: ['Double-layer hood', 'Kangaroo pocket', 'Ribbed cuffs & hem', 'Custom aglets'],
    icon: 'hoodie'
  },
  {
    id: 'anorak',
    name: 'Techwear Wind Anorak',
    tagline: 'Quarter-Zip Tactical Shell',
    basePrice: 220,
    features: ['Stand collar hood', 'Magnetic chest pouch', 'Taped weather seams', 'Drawcord hem'],
    icon: 'anorak'
  },
  {
    id: 'tee',
    name: 'Cyber Heavyweight Tee',
    tagline: '320GSM Boxy Raw-Hem Street Tee',
    basePrice: 95,
    features: ['Thick 1.2" ribbed collar', 'Seamless drop shoulders', 'Raw industrial hem'],
    icon: 'tee'
  }
];

export const FABRICS = [
  {
    id: 'cotton',
    name: '500GSM French Terry',
    category: 'Heavyweight Loopback',
    priceUplift: 0,
    roughness: 0.88,
    metalness: 0.04,
    bumpScale: 0.08,
    gsm: '500 GSM',
    warmth: '9/10',
    waterResist: '3/10',
    description: 'Ultra-dense 100% organic cotton loopback with structured drape and heavyweight handfeel.',
    badge: 'SIGNATURE'
  },
  {
    id: 'nylon',
    name: 'Matte Tech Nylon',
    category: 'Hydrophobic Weave',
    priceUplift: 25,
    roughness: 0.32,
    metalness: 0.22,
    bumpScale: 0.03,
    gsm: '340 GSM',
    warmth: '7/10',
    waterResist: '9/10',
    description: 'DWR-coated technical micro-nylon with anisotropic sheen, silent movement, and water beading.',
    badge: 'WEATHERPROOF'
  },
  {
    id: 'fleece',
    name: 'Vintage Acid Fleece',
    category: 'Distressed Heavy Knit',
    priceUplift: 30,
    roughness: 0.95,
    metalness: 0.02,
    bumpScale: 0.12,
    gsm: '480 GSM',
    warmth: '10/10',
    waterResist: '2/10',
    description: 'Hand-dyed enzyme acid wash fleece with raw micro-distressing and broken-in vintage texture.',
    badge: 'LIMITED'
  },
  {
    id: 'ripstop',
    name: 'Cyber Grid Ripstop',
    category: 'Reinforced Grid Matrix',
    priceUplift: 35,
    roughness: 0.42,
    metalness: 0.35,
    bumpScale: 0.06,
    gsm: '380 GSM',
    warmth: '6/10',
    waterResist: '8/10',
    description: 'Ultra-high tensile tactical crosshatch grid with subtle prismatic reflections.',
    badge: 'TACTICAL'
  },
  {
    id: 'chrome',
    name: 'Liquid Chrome Foil',
    category: 'Cyber Streetwear Laminate',
    priceUplift: 55,
    roughness: 0.18,
    metalness: 0.85,
    bumpScale: 0.02,
    gsm: '420 GSM',
    warmth: '5/10',
    waterResist: '9/10',
    description: 'Mirror-finish aerospace metallic laminate with high specular response under studio lights.',
    badge: 'HYPER'
  }
];

export const COLORWAYS = [
  { id: 'onyx', name: 'Cyber Onyx', hex: '#111215', text: '#FFFFFF', tag: 'Core Black' },
  { id: 'hazard', name: 'Hazard Orange', hex: '#FF5500', text: '#000000', tag: 'High-Vis' },
  { id: 'acid', name: 'Acid Lime', hex: '#D2FF00', text: '#000000', tag: 'Neon Volt' },
  { id: 'cyan', name: 'Glitch Cyan', hex: '#00D9F5', text: '#000000', tag: 'Laser' },
  { id: 'concrete', name: 'Washed Concrete', hex: '#63656C', text: '#FFFFFF', tag: 'Industrial' },
  { id: 'chalk', name: 'Ghost Chalk', hex: '#EAEAEF', text: '#000000', tag: 'Off-White' },
  { id: 'purple', name: 'Phantom Violet', hex: '#6B21A8', text: '#FFFFFF', tag: 'Deep Cyber' },
  { id: 'crimson', name: 'Blood Crimson', hex: '#991B1B', text: '#FFFFFF', tag: 'Dark Red' },
  { id: 'moss', name: 'Tactical Moss', hex: '#2D3728', text: '#FFFFFF', tag: 'Military' },
  { id: 'sand', name: 'Dune Sand', hex: '#9A8470', text: '#000000', tag: 'Desert' },
];

export const GRAPHIC_PRESETS = [
  {
    id: 'none',
    name: 'Clean Minimal',
    subtitle: 'No graphic overlay',
    priceUplift: 0,
  },
  {
    id: 'tokyo_2099',
    name: 'NEO-TOKYO // 2099',
    subtitle: 'Cyberpunk Kanji & coordinates',
    priceUplift: 20,
    tag: 'BESTSELLER'
  },
  {
    id: 'zero_system',
    name: 'OFF-GRID // SYSTEM',
    subtitle: 'Industrial barcode & specs',
    priceUplift: 15,
    tag: 'BRUTALIST'
  },
  {
    id: 'matrix_skull',
    name: 'ACID GLITCH // SKULL',
    subtitle: 'High-density vector artwork',
    priceUplift: 25,
    tag: 'GRAPHIC'
  },
  {
    id: 'hazard_stencil',
    name: 'HAZARD // LEVEL 04',
    subtitle: 'Caution warning typography',
    priceUplift: 18,
    tag: 'TECHWEAR'
  },
  {
    id: 'custom_text',
    name: 'CUSTOM SCREENPRINT',
    subtitle: 'Live typography engine',
    priceUplift: 30,
    tag: 'CUSTOM'
  }
];

export const GRAPHIC_PLACEMENTS = [
  { id: 'chest', name: 'Chest Center', icon: 'chest', desc: 'Mid-chest focal position' },
  { id: 'back', name: 'Back Hero', icon: 'back', desc: 'Oversized brutalist rear canvas' },
  { id: 'sleeve', name: 'Left Sleeve', icon: 'sleeve', desc: 'Vertical coordinate typography' },
  { id: 'pocket', name: 'Pocket Tag', icon: 'pocket', desc: 'Subtle technical micro-badge' }
];

export const HARDWARE_FINISHES = [
  { id: 'stealth', name: 'Stealth Matte Black', hex: '#1c1c1f', uplift: 0 },
  { id: 'chrome', name: 'Brushed Chrome', hex: '#d4d4d8', uplift: 10 },
  { id: 'neon_orange', name: 'Anodized Orange', hex: '#ff5500', uplift: 12 },
  { id: 'gold', name: '24K Liquid Gold', hex: '#eab308', uplift: 20 }
];

export const DRAWSTRING_COLORS = [
  { id: 'match', name: 'Match Fabric', hex: 'inherit' },
  { id: 'black', name: 'Matte Black', hex: '#111111' },
  { id: 'orange', name: 'Safety Orange', hex: '#ff5500' },
  { id: 'acid', name: 'Acid Volt', hex: '#d2ff00' },
  { id: 'white', name: 'Pure White', hex: '#ffffff' }
];

export const SIZES = [
  { id: 'XS', label: 'XS', chest: '44"', length: '26.5"', stock: 4, fit: 'Cropped Boxy' },
  { id: 'S', label: 'S', chest: '46"', length: '27.5"', stock: 12, fit: 'Slightly Oversized' },
  { id: 'M', label: 'M', chest: '48"', length: '28.5"', stock: 18, fit: 'True Boxy (Model Choice)' },
  { id: 'L', label: 'L', chest: '50"', length: '29.5"', stock: 8, fit: 'Heavy Oversized' },
  { id: 'XL', label: 'XL', chest: '53"', length: '30.5"', stock: 5, fit: 'Exaggerated Drape' },
  { id: 'XXL', label: 'XXL', chest: '56"', length: '31.5"', stock: 2, fit: 'Extreme Streetwear' },
];

export const QUICK_PRESETS = [
  {
    id: 'preset_acronym',
    name: 'ACRNM // STEALTH',
    silhouette: 'hoodie',
    fabric: 'nylon',
    colorway: 'onyx',
    graphic: 'zero_system',
    placement: 'chest',
    hardware: 'stealth',
    drawstring: 'black',
    accentLight: '#FF5500',
    lightingPreset: 'darkroom'
  },
  {
    id: 'preset_tokyo',
    name: 'TOKYO // 2099',
    silhouette: 'hoodie',
    fabric: 'cotton',
    colorway: 'hazard',
    graphic: 'tokyo_2099',
    placement: 'back',
    hardware: 'neon_orange',
    drawstring: 'black',
    accentLight: '#00F0FF',
    lightingPreset: 'neon_city'
  },
  {
    id: 'preset_acid',
    name: 'VOLT // MATRIX',
    silhouette: 'anorak',
    fabric: 'ripstop',
    colorway: 'acid',
    graphic: 'matrix_skull',
    placement: 'chest',
    hardware: 'chrome',
    drawstring: 'acid',
    accentLight: '#D2FF00',
    lightingPreset: 'acid_club'
  },
  {
    id: 'preset_chalk',
    name: 'CONCRETE // MONO',
    silhouette: 'tee',
    fabric: 'fleece',
    colorway: 'chalk',
    graphic: 'hazard_stencil',
    placement: 'back',
    hardware: 'chrome',
    drawstring: 'white',
    accentLight: '#FF3E00',
    lightingPreset: 'studio_runway'
  }
];

export const LIGHTING_PRESETS = [
  { id: 'darkroom', name: 'Darkroom Minimal', bg: '#08080c', rimColor: '#FF5500', ambient: 0.45, key: 1.6 },
  { id: 'neon_city', name: 'Tokyo Cyber Neon', bg: '#06070d', rimColor: '#00F0FF', ambient: 0.35, key: 1.8 },
  { id: 'acid_club', name: 'Underground Acid', bg: '#080a06', rimColor: '#D2FF00', ambient: 0.4, key: 1.7 },
  { id: 'studio_runway', name: 'High-Key Runway', bg: '#101018', rimColor: '#FFFFFF', ambient: 0.7, key: 2.2 }
];
