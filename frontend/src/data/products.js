// MP Brand — product catalog (67 parts + 7 complete machines)
// Categories: drums, gears, shafts, clutch, bearings, pedestals, pulleys, rollers, brakes, chain-wheels, brackets, moulds, misc

export const categories = [
  { id: "all", label: "All Products" },
  { id: "machines", label: "Complete Machines" },
  { id: "drums", label: "Drums" },
  { id: "gears", label: "Gears" },
  { id: "shafts", label: "Shafts" },
  { id: "clutch", label: "Clutch" },
  { id: "bearings", label: "Bearings" },
  { id: "pedestals", label: "Pedestals" },
  { id: "pulleys", label: "Pulleys" },
  { id: "rollers", label: "Rollers" },
  { id: "brakes", label: "Brakes" },
  { id: "chain-wheels", label: "Chain Wheels" },
  { id: "brackets", label: "Brackets" },
  { id: "moulds", label: "Moulds" },
  { id: "misc", label: "Miscellaneous" },
];

const rawProducts = [

  // ── complete machines ──────────────────────────────
  {
    id: 84, name: "Concrete Mixer Machine (Complete)", category: "machines",
    detail: "Complete cement concrete mixer machine, made by MP Brand in Ahmedabad. Available in manual and engine operated models.",
    image: "/images/products/concrete-mixer-machine.webp",
    note: "For export we can dismantle the machine and send it with all the parts required to assemble it at your site.",
    seoDesc: "Buy a complete cement concrete mixer machine from MP Brand, Ahmedabad, India, in manual and engine operated models. For export we dismantle the machine and ship it with all the parts required. Supplied across India, exported to Africa and the Middle East.",
    faqs: [
      { q: "Does MP Brand sell the complete concrete mixer machine?", a: "Yes. Besides spare parts, we sell the complete cement concrete mixer machine, made in Ahmedabad, in both manual and engine operated models." },
      { q: "Do you make manual and engine operated mixer machines?", a: "Yes. We sell both the manually operated and the engine operated cement concrete mixer machine." },
      { q: "Can you export the complete mixer machine?", a: "Yes. For export we can dismantle the machine and send it with all the parts required to assemble it again at your site." },
      { q: "How do I get a quote for the mixer machine?", a: "Message us on WhatsApp at +91 9824155389 or email mpcementmixerparts@gmail.com with your country or city and quantity." },
    ],
  },

  {
    id: 85, name: "Cement Mixer Machine Without Hopper", category: "machines",
    detail: "Cement Mixer Machine Without Hopper on a heavy steel chassis with 4 pneumatic wheels.",
    image: "/images/products/cement-mixer-machine-without-hopper.webp",
    specs: [
      { label: "Chassis", value: "Heavy steel chassis on 4 pneumatic wheels" },
      { label: "Drum", value: "Specially shaped mixing blades for efficient mixing" },
      { label: "Power", value: "5 HP air-cooled diesel engine or 5 HP electric motor" },
      { label: "Size (approx.)", value: "8' L x 5'6\" W x 6'2\" H" },
      { label: "Weight (approx.)", value: "900 kg" },
    ],
  },
  {
    id: 86, name: "Cement Mixer Machine Half Bag", category: "machines",
    detail: "Cement Mixer Machine Half Bag on a heavy steel chassis with 4 pneumatic wheels.",
    image: "/images/products/cement-mixer-machine-half-bag.webp",
    note: "Motor body and diesel body models",
    specs: [
      { label: "Chassis", value: "Heavy steel chassis on 4 pneumatic wheels" },
      { label: "Drum", value: "Cast iron drum and yoke with mixing blades" },
      { label: "Power", value: "5 HP air-cooled diesel engine or 2 HP electric motor" },
      { label: "Size (approx.)", value: "8' L x 5'6\" W x 5'6\" H" },
      { label: "Weight (approx.)", value: "700 kg" },
    ],
  },
  {
    id: 87, name: "Cement Mixer Machine With Hopper", category: "machines",
    detail: "Cement Mixer Machine With Hopper on a heavy steel chassis with 4 pneumatic wheels.",
    image: "/images/products/cement-mixer-machine-with-hopper.webp",
    note: "Easy to operate",
    specs: [
      { label: "Chassis", value: "Heavy steel chassis on 4 pneumatic wheels" },
      { label: "Drum", value: "Cast iron mixing blades" },
      { label: "Power", value: "6.5 or 7.5 HP air-cooled diesel engine, or 5 HP electric motor" },
      { label: "Size (approx.)", value: "9'6\" L x 6'8\" W x 9'5\" H" },
      { label: "Weight (approx.)", value: "1375 to 1450 kg" },
    ],
  },
  {
    id: 88, name: "Cement Mixer Machine Stand Type With Motor", category: "machines",
    detail: "Fixed stand type Cement Mixer Machine with electric motor, for cement pipe factories.",
    image: "/images/products/cement-mixer-machine-stand-type-with-motor.webp",
    specs: [
      { label: "Type", value: "Fixed stand type, no wheels" },
      { label: "Drive", value: "Electric motor" },
      { label: "Use", value: "Cement pipe factories" },
      { label: "Specifications", value: "On request" },
    ],
  },
  {
    id: 89, name: "Cement Mixer Machine With Electric Motor for Cement Pipe", category: "machines",
    detail: "Wheeled Cement Mixer Machine with electric motor, made for cement pipe factories.",
    image: "/images/products/cement-mixer-machine-with-electric-motor-for-cement-pipe.webp",
    specs: [
      { label: "Type", value: "Wheeled version" },
      { label: "Drive", value: "Electric motor" },
      { label: "Use", value: "Made for cement pipe factories" },
      { label: "Specifications", value: "On request" },
    ],
  },
  {
    id: 90, name: "Monkey Lift 150 / 300 kg", category: "machines",
    detail: "Monkey Lift in two models, SM-150 (150 kg) and SM-300 (300 kg).",
    image: "/images/products/monkey-lift-150-300-kg.webp",
    specs: [
      { label: "Models", value: "SM-150 (150 kg) and SM-300 (300 kg)" },
      { label: "Height", value: "100 ft" },
      { label: "Boom length", value: "About 6.5 ft" },
      { label: "Power", value: "2 HP electric motor (SM-150), 3 HP single or three phase (SM-300)" },
      { label: "Supplied with", value: "Complete with 2 buckets and 2 wheel barrows" },
      { label: "Wire rope", value: "10 mm" },
    ],
  },

  // ── drums ──────────────────────────────
  { id: 1, name: "Drum & Yoke", category: "drums", detail: "Cast drum and yoke assembly for concrete mixers.", image: "/images/products/drum-yoke.webp" },
  { id: 70, name: "CI Miller Drum New Model", category: "drums", detail: "Cast iron Miller mixer drum, new model.", image: "/images/products/ci-miller-drum-new-model.webp" },
  { id: 71, name: "CI Miller Drum", category: "drums", detail: "Cast iron Miller mixer machine drum.", image: "/images/products/ci-miller-drum.webp" },
  { id: 3, name: "Yoke", category: "drums", detail: "Yoke component for mixer drum support.", image: "/images/products/yoke.webp" },
  { id: 72, name: "Fabricated Yoke", category: "drums", detail: "Fabricated yoke for mixer drum support.", image: "/images/products/fabricated-yoke.webp" },
  { id: 4, name: "Drum Cap Bearing Type", category: "drums", detail: "Bearing-type drum cap in wear-resistant cast iron.", image: "/images/products/drum-cap-bearing-type.webp" },
  { id: 5, name: "Drum Cap Heavy", category: "drums", detail: "Heavy-section drum cap.", image: "/images/products/drum-cap-heavy.webp" },
  { id: 6, name: "Wire Drum Big", category: "drums", detail: "Large wire drum for hoist applications.", image: "/images/products/wire-drum-big.webp" },
  { id: 7, name: "Wire Drum Small", category: "drums", detail: "Compact wire drum for light-duty hoists.", image: "/images/products/wire-drum-small.webp" },
  { id: 8, name: "Winch Wire Drum (Tower Hoist)", category: "drums", detail: "Winch wire drum for tower hoists.", image: "/images/products/winch-wire-drum-tower-hoist.webp" },

  // ── gears ──────────────────────────────
  { id: 9, name: "12T Bevel Gear", category: "gears", detail: "12-tooth bevel gear for mixer drives.", image: "/images/products/12t-bevel-gear.webp" },
  { id: 12, name: "1/2 Bag 18 Teeth Gear", category: "gears", detail: "18-tooth half-bag mixer transmission gear.", image: "/images/products/15t-1-2-bag-gear.webp" },
  { id: 14, name: "14/10 14 Teeth Gear", category: "gears", detail: "14/10 series 14-tooth transmission gear.", image: "/images/products/15t-1-2-bag-gear.webp" },
  { id: 16, name: "15T 1:2 Bag Gear", category: "gears", detail: "15-tooth gear for half-bag mixer drives.", image: "/images/products/15t-1-2-bag-gear.webp" },
  { id: 17, name: "85 Teeth Miller Ring", category: "gears", detail: "Miller 85-tooth ring gear.", image: "/images/products/85-teeth-miller-ring.webp" },
  { id: 18, name: "85 Teeth Sayaji Ring", category: "gears", detail: "Sayaji-compatible 85-tooth ring gear.", image: "/images/products/85-teeth-sayaji-ring.webp" },
  { id: 19, name: "60T Female Gear", category: "gears", detail: "60-tooth female (clutch) gear.", image: "/images/products/60t-female-gear.webp" },
  { id: 20, name: "70T 1:2 Bag Gear Ring", category: "gears", detail: "70-tooth ring gear for half-bag mixers.", image: "/images/products/70t-1-2-bag-gear-ring.webp" },
  { id: 21, name: "11 Teeth Bush Gear", category: "gears", detail: "11-tooth bush gear, bushed-bore design.", image: "/images/products/11-teeth-bush-gear.webp" },
  { id: 22, name: "10 Teeth Gear", category: "gears", detail: "10-tooth pinion gear.", image: "/images/products/10-teeth-gear.webp" },
  { id: 74, name: "9T Jockey Gear", category: "gears", detail: "9-tooth jockey gear.", image: "/images/products/9t-jockey-gear.webp" },

  // ── shafts ──────────────────────────────
  { id: 23, name: "12T Pinion Shaft", category: "shafts", detail: "Integrated 12-tooth pinion shaft.", image: "/images/products/12t-pinion-shaft.webp" },
  { id: 25, name: "Drum Shaft", category: "shafts", detail: "Main drum support shaft.", image: "/images/products/drum-shaft.webp" },
  { id: 26, name: "10 Teeth Pinion Shaft", category: "shafts", detail: "10-tooth integrated pinion shaft.", image: "/images/products/12t-pinion-shaft.webp" },

  // ── clutch ──────────────────────────────
  { id: 29, name: "Clutch Cone", category: "clutch", detail: "Clutch cone with machined mating surface.", image: "/images/products/clutch-cone.webp" },
  { id: 75, name: "Clutch Cap", category: "clutch", detail: "Clutch cap casting.", image: "/images/products/clutch-cap.webp" },
  { id: 30, name: "Clutch Arm Two Part", category: "clutch", detail: "Two-part clutch arm assembly.", image: "/images/products/clutch-arm-two-part.webp" },

  // ── bearings ──────────────────────────────
  { id: 31, name: "Plain Bearing Without Bush", category: "bearings", detail: "Plain bearing housing, no bush variant.", image: "/images/products/plain-bearing-without-bush.webp" },
  { id: 32, name: "Plain Bearing With Bush", category: "bearings", detail: "Plain bearing housing with pressed-in bush.", image: "/images/products/plain-bearing-with-bush.webp" },
  { id: 33, name: "Helix Bearing With Bush", category: "bearings", detail: "Helix bearing assembly with bush.", image: "/images/products/helix-bearing-with-bush.webp" },
  { id: 34, name: "GM Drum Bush", category: "bearings", detail: "GM-pattern drum bush.", image: "/images/products/gm-drum-bush.webp" },

  // ── pedestals ──────────────────────────────
  { id: 35, name: "Yoke Pedestal", category: "pedestals", detail: "Pedestal-mounted yoke bearing support.", image: "/images/products/yoke-pedestal.webp" },
  { id: 36, name: "Y Pedestal", category: "pedestals", detail: "Y-pattern cast pedestal for mixer frames.", image: "/images/products/y-pedestal.webp" },
  { id: 37, name: "Hopper Pedestal", category: "pedestals", detail: "Hopper-side pedestal mount.", image: "/images/products/top-shaft-pedestal-1.webp" },
  { id: 38, name: "Top Shaft Pedestal 1", category: "pedestals", detail: "Top shaft bearing pedestal.", image: "/images/products/top-shaft-pedestal-1.webp" },
  { id: 39, name: "Top Shaft Pedestal 2", category: "pedestals", detail: "Top shaft bearing pedestal, alternate pattern.", image: "/images/products/top-shaft-pedestal-2.webp" },
  { id: 40, name: "Dead Eye Pedestal", category: "pedestals", detail: "Dead-eye pedestal for fixed-axle mounts.", image: "/images/products/dead-eye-pedestal.webp" },
  { id: 42, name: "Bearing Pedestal", category: "pedestals", detail: "General-purpose bearing pedestal casting.", image: "/images/products/bearing-pedestal.webp" },

  // ── pulleys ──────────────────────────────
  { id: 43, name: "Cable Roller Pulley", category: "pulleys", detail: "Cable guide roller pulley.", image: "/images/products/cable-roller-pulley.webp" },
  { id: 44, name: "Bearing Pulley", category: "pulleys", detail: "Pulley with integrated bearing seat.", image: "/images/products/bearing-pulley.webp" },
  { id: 45, name: "11-Inch Bearing Bush Pulley", category: "pulleys", detail: "11-inch bearing bush pulley.", image: "/images/products/11-inch-bearing-bush-pulley.webp" },
  { id: 46, name: "20\" 2B Pulley", category: "pulleys", detail: "20-inch twin-belt (2B) pulley.", image: "/images/products/20-2b-pulley.webp" },
  { id: 47, name: "3.5\" 2B Pulley", category: "pulleys", detail: "3.5-inch twin-belt (2B) pulley.", image: "/images/products/3-5-2b-pulley.webp" },
  { id: 48, name: "Mini Crane Pulley", category: "pulleys", detail: "Compact pulley for mini-crane applications.", image: "/images/products/mini-crane-pulley.webp" },

  // ── rollers ──────────────────────────────
  { id: 49, name: "Bearing Roller", category: "rollers", detail: "Roller with bearing fitment.", image: "/images/products/bearing-roller.webp" },
  { id: 50, name: "Top & Bottom Roller", category: "rollers", detail: "Top and bottom support rollers.", image: "/images/products/top-bottom-roller.webp" },
  { id: 52, name: "Top Roller Pin", category: "rollers", detail: "Pin for top roller assemblies.", image: "/images/products/top-roller-pin.webp" },
  { id: 53, name: "Fiber Roller", category: "rollers", detail: "Fiber roller for low-noise operation.", image: "/images/products/fiber-roller.webp" },

  // ── brakes ──────────────────────────────
  { id: 54, name: "Brake Band Lever", category: "brakes", detail: "Lever arm for brake band actuation.", image: "/images/products/brake-band-lever.webp" },
  { id: 55, name: "Brake Anchor", category: "brakes", detail: "Anchor bracket for brake band assemblies.", image: "/images/products/brake-anchor.webp" },
  { id: 56, name: "Brake Shoe", category: "brakes", detail: "Brake shoe for band brake systems.", image: "/images/products/brake-shoe.webp" },

  // ── chain-wheels ──────────────────────────────
  { id: 58, name: "66T 3:4 Ring", category: "chain-wheels", detail: "66-tooth 3:4 chain wheel ring.", image: "/images/products/66t-3-4-ring.webp" },
  { id: 77, name: "86T 3:4", category: "chain-wheels", detail: "86-tooth 3:4 chain wheel.", image: "/images/products/86t-3-4.webp" },
  { id: 60, name: "46*1 T Ring", category: "chain-wheels", detail: "46*1 tooth chain wheel ring.", image: "/images/products/46-1-t-ring.webp" },
  { id: 61, name: "48 Teeth Chain Wheel", category: "chain-wheels", detail: "48-tooth chain drive sprocket.", image: "/images/products/46-1-t-ring.webp" },
  { id: 78, name: "11*1 T Combi Sprocket", category: "chain-wheels", detail: "11*1 tooth combi sprocket.", image: "/images/products/11-1-t-combi-sprocket.webp" },
  { id: 79, name: "38*1 Chain Wheel", category: "chain-wheels", detail: "38*1 tooth chain wheel.", image: "/images/products/38-1-chain-wheel.webp" },

  // ── brackets ──────────────────────────────
  { id: 62, name: "DP Bracket", category: "brackets", detail: "Cast and machined DP bracket.", image: "/images/products/dp-bracket.webp" },
  { id: 80, name: "Idle Bracket", category: "brackets", detail: "Idler bracket casting.", image: "/images/products/idle-bracket.webp" },

  // ── moulds ──────────────────────────────
  { id: 63, name: "Cube Mould", category: "moulds", detail: "Concrete cube test mould.", image: "/images/products/cube-mould.webp" },

  // ── misc ──────────────────────────────
  { id: 65, name: "Hub with Axle", category: "misc", detail: "Hub with axle for mixer drive components.", image: "/images/products/hub-with-axle.webp" },
  { id: 66, name: "Balance Weight", category: "misc", detail: "Counter-balance weight, cast iron.", image: "/images/products/balance-weight.webp" },
  { id: 67, name: "Handle Lever", category: "misc", detail: "Operator handle lever.", image: "/images/products/handle-lever.webp" },
  { id: 81, name: "Hand Wheel Bush", category: "misc", detail: "Bush for hand wheel assemblies.", image: "/images/products/hand-wheel-bush.webp" },
  { id: 68, name: "Hand Wheel Pipe Ring", category: "misc", detail: "Pipe ring for hand wheel assemblies.", image: "/images/products/hand-wheel-pipe-ring.webp" },
  { id: 82, name: "Cam", category: "misc", detail: "Cast cam for mixer mechanisms.", image: "/images/products/cam.webp" },
  { id: 83, name: "Shaker Lever", category: "misc", detail: "Shaker lever casting.", image: "/images/products/shaker-lever.webp" },
];

// ── Slugs & helpers (used by /products/:slug, sitemap and SEO) ───────────
export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Every product gets a unique, stable slug built from its name.
const seen = new Set();
export const products = rawProducts.map((p) => {
  let slug = slugify(p.name);
  if (seen.has(slug)) slug = `${slug}-${p.id}`;
  seen.add(slug);
  return { ...p, slug };
});

export const categoryLabel = (id) =>
  categories.find((c) => c.id === id)?.label || id;

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

// Same category first, then fill up from the other products. Always `limit` items.
export const getRelatedProducts = (product, limit = 4) => {
  const same = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products.filter((p) => p.category !== product.category);
  return [...same, ...others].slice(0, limit);
};
