// metal 特化の overlay（tools/calibrate_spec.py が生成。手で書き換えない。調整は表を直して --write）。設計は docs/特化モード設計.md §2。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.metal.ready = true;
GAME_DATA.specs.metal.botPlan = [];
GAME_DATA.specs.metal.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "steel": {
    "x": 366,
    "color": "#3d5a80",
    "name": "一貫製鉄",
    "icon": "🔩",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "steelMill",
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [
     "steelPlate",
     "steelSection",
     "steelPipe"
    ],
    "resources": [
     "steelPlate",
     "steelSection",
     "steelPipe",
     "ironore",
     "coal"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "alumina": {
    "x": 1100,
    "color": "#3d5a80",
    "name": "アルミナ",
    "icon": "⚪",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "aluminaRefinery"
    ],
    "recipes": [
     "alumina"
    ],
    "resources": [
     "alumina",
     "bauxite"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "copper": {
    "x": 1833,
    "color": "#3d5a80",
    "name": "銅",
    "icon": "🔶",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "copperSmelter"
    ],
    "recipes": [
     "copper",
     "copperRefined"
    ],
    "resources": [
     "copper",
     "copperRefined",
     "copperore"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "eaf": {
    "x": 366,
    "color": "#3d5a80",
    "name": "電炉製鉄",
    "icon": "♻️",
    "tier": 3,
    "needs": [
     "steel"
    ],
    "buildings": [
     "eafMill"
    ],
    "recipes": [
     "ecoSteel"
    ],
    "resources": [
     "ecoSteel",
     "scrap"
    ],
    "tickets": 1
   },
   "smelt": {
    "x": 1100,
    "color": "#3d5a80",
    "name": "アルミ製錬",
    "icon": "🥫",
    "tier": 3,
    "needs": [
     "alumina"
    ],
    "buildings": [
     "aluminumSmelter"
    ],
    "recipes": [
     "aluminum",
     "alSheet",
     "alExtrusion"
    ],
    "resources": [
     "aluminum",
     "alSheet",
     "alExtrusion"
    ],
    "tickets": 1
   },
   "wire": {
    "x": 1833,
    "color": "#3d5a80",
    "name": "電線",
    "icon": "🔗",
    "tier": 3,
    "needs": [
     "copper",
     "smelt"
    ],
    "buildings": [
     "cableFactory"
    ],
    "recipes": [
     "cable"
    ],
    "resources": [
     "cable"
    ],
    "tickets": 1
   },
   "special": {
    "x": 366,
    "color": "#3d5a80",
    "name": "特殊鋼",
    "icon": "⚙️",
    "tier": 4,
    "needs": [
     "steel",
     "eaf"
    ],
    "buildings": [
     "specialSteelFactory"
    ],
    "recipes": [
     "specialSteel",
     "highAlloy"
    ],
    "resources": [
     "specialSteel",
     "highAlloy",
     "rareMetal"
    ],
    "tickets": 2
   },
   "hydrogen": {
    "x": 1100,
    "color": "#3d5a80",
    "name": "水素還元製鉄",
    "icon": "💧",
    "tier": 4,
    "needs": [
     "eaf"
    ],
    "buildings": [
     "hydrogenSteelMill"
    ],
    "recipes": [
     "greenSteel"
    ],
    "resources": [
     "greenSteel"
    ],
    "tickets": 2,
    "research": "metal_h2a"
   },
   "recycle": {
    "x": 1833,
    "color": "#3d5a80",
    "name": "リサイクル",
    "icon": "♻️",
    "tier": 4,
    "needs": [
     "eaf",
     "smelt"
    ],
    "buildings": [
     "recyclingFactory"
    ],
    "recipes": [
     "recycledSteel",
     "recycledAl"
    ],
    "resources": [
     "recycledSteel",
     "recycledAl"
    ],
    "tickets": 2
   },
   "rare": {
    "x": 1100,
    "color": "#3d5a80",
    "name": "レアメタル・リチウム",
    "icon": "💎",
    "tier": 5,
    "needs": [
     "special",
     "copper"
    ],
    "buildings": [
     "rareMetalRefinery"
    ],
    "recipes": [
     "refinedRare",
     "lithiumCmp"
    ],
    "resources": [
     "refinedRare",
     "lithiumCmp",
     "lithiumOre"
    ],
    "tickets": 2,
    "research": "metal_rare"
   }
  }
 },
 "resources": {
  "scrap": {
   "name": "スクラップ",
   "unit": "t",
   "kind": "raw",
   "tier": 3,
   "canBuy": true,
   "canSell": false,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 40,
   "volatility": 0.04,
   "marketDepth": 1000000,
   "color": "#9a8f86",
   "lot": 200
  },
  "steelPlate": {
   "name": "鋼板",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 160,
   "volatility": 0.03,
   "marketDepth": 8500,
   "color": "#7c8a99"
  },
  "steelSection": {
   "name": "形鋼",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 140,
   "volatility": 0.03,
   "marketDepth": 10200,
   "color": "#6c7a89"
  },
  "steelPipe": {
   "name": "鋼管",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 180,
   "volatility": 0.03,
   "marketDepth": 5100,
   "color": "#8c9aa9"
  },
  "ecoSteel": {
   "name": "電炉鋼",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 170,
   "volatility": 0.035,
   "marketDepth": 5950,
   "color": "#8a9a8a"
  },
  "greenSteel": {
   "name": "グリーン鋼",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 320,
   "volatility": 0.035,
   "marketDepth": 33656,
   "color": "#5aa07a",
   "depthByResearch": [
    {
     "research": "metal_h2a",
     "mul": 0.4
    },
    {
     "research": "metal_h2b",
     "mul": 1.0
    }
   ]
  },
  "specialSteel": {
   "name": "特殊鋼",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 1400,
   "volatility": 0.04,
   "marketDepth": 6528,
   "color": "#a0a0c0"
  },
  "highAlloy": {
   "name": "高機能合金",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 2200,
   "volatility": 0.04,
   "marketDepth": 4154,
   "color": "#c0a0c0"
  },
  "alumina": {
   "name": "アルミナ",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 40,
   "volatility": 0.03,
   "marketDepth": 13600,
   "color": "#e0e0d8"
  },
  "alSheet": {
   "name": "アルミ板",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 940.0,
   "volatility": 0.03,
   "marketDepth": 5100,
   "color": "#b8c4cc"
  },
  "alExtrusion": {
   "name": "アルミ押出材",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 940.0,
   "volatility": 0.03,
   "marketDepth": 4250,
   "color": "#a8b4bc"
  },
  "copperRefined": {
   "name": "精銅",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 1880.0,
   "volatility": 0.035,
   "marketDepth": 4250,
   "color": "#d08040"
  },
  "refinedRare": {
   "name": "高純度金属",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 3200,
   "volatility": 0.05,
   "marketDepth": 7139,
   "color": "#8a7fc0"
  },
  "lithiumCmp": {
   "name": "リチウム化合物",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 7500,
   "volatility": 0.06,
   "marketDepth": 3046,
   "color": "#5fb59a"
  },
  "recycledSteel": {
   "name": "再生鉄",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 150,
   "volatility": 0.03,
   "marketDepth": 30462,
   "color": "#7a8a7a"
  },
  "recycledAl": {
   "name": "再生アルミ",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 380,
   "volatility": 0.03,
   "marketDepth": 12024,
   "color": "#9aaab0"
  },
  "rareMetal": {
   "tier": 3
  },
  "copper": {
   "tier": 3,
   "basePrice": 710.0,
   "marketDepth": 1500
  },
  "coal": {
   "tier": 3
  },
  "copperore": {
   "tier": 3
  },
  "aluminum": {
   "tier": 3,
   "basePrice": 354.0,
   "marketDepth": 4159
  },
  "ironore": {
   "tier": 3
  },
  "cable": {
   "tier": 3,
   "basePrice": 4060.0,
   "marketDepth": 3000
  },
  "bauxite": {
   "tier": 3
  },
  "lithiumOre": {
   "tier": 3
  }
 },
 "recipes": {
  "steelPlate": {
   "name": "鋼板",
   "inputs": {
    "ironore": 1.6,
    "coal": 0.8
   },
   "outputs": {
    "steelPlate": 1
   },
   "opexPerUnit": 85.3,
   "energyShare": 0.12,
   "speed": 0.628
  },
  "steelSection": {
   "name": "形鋼",
   "inputs": {
    "ironore": 1.5,
    "coal": 0.8
   },
   "outputs": {
    "steelSection": 1
   },
   "opexPerUnit": 73.4,
   "energyShare": 0.12,
   "speed": 0.717
  },
  "steelPipe": {
   "name": "鋼管",
   "inputs": {
    "ironore": 1.7,
    "coal": 0.9
   },
   "outputs": {
    "steelPipe": 1
   },
   "opexPerUnit": 95.9,
   "energyShare": 0.12,
   "speed": 0.562
  },
  "ecoSteel": {
   "name": "電炉鋼",
   "inputs": {
    "scrap": 1.1
   },
   "outputs": {
    "ecoSteel": 1
   },
   "opexPerUnit": 60.1,
   "energyShare": 0.12,
   "speed": 0.994
  },
  "greenSteel": {
   "name": "グリーン鋼",
   "inputs": {
    "ironore": 1.5,
    "scrap": 0.2
   },
   "outputs": {
    "greenSteel": 1
   },
   "opexPerUnit": 169.5,
   "energyShare": 0.12,
   "speed": 39.889
  },
  "specialSteel": {
   "name": "特殊鋼",
   "inputs": {
    "steelPlate": 0.9,
    "rareMetal": 0.12
   },
   "outputs": {
    "specialSteel": 1
   },
   "opexPerUnit": 484.9,
   "energyShare": 0.12,
   "speed": 19.341
  },
  "highAlloy": {
   "name": "高機能合金",
   "inputs": {
    "ecoSteel": 0.8,
    "rareMetal": 0.2
   },
   "outputs": {
    "highAlloy": 1
   },
   "opexPerUnit": 864.2,
   "energyShare": 0.12,
   "speed": 12.308
  },
  "alumina": {
   "name": "アルミナ",
   "inputs": {
    "bauxite": 2.0
   },
   "outputs": {
    "alumina": 1
   },
   "opexPerUnit": 5.8,
   "energyShare": 0.12,
   "speed": 5.086
  },
  "aluminum": {
   "name": "アルミ",
   "inputs": {
    "alumina": 1.9
   },
   "outputs": {
    "aluminum": 1
   },
   "opexPerUnit": 109.4,
   "energyShare": 0.12,
   "speed": 7.043
  },
  "alSheet": {
   "name": "アルミ板",
   "inputs": {
    "aluminum": 1.05
   },
   "outputs": {
    "alSheet": 1
   },
   "opexPerUnit": 103.6,
   "energyShare": 0.12,
   "speed": 2.835
  },
  "alExtrusion": {
   "name": "アルミ押出材",
   "inputs": {
    "aluminum": 1.05
   },
   "outputs": {
    "alExtrusion": 1
   },
   "opexPerUnit": 100.3,
   "energyShare": 0.12,
   "speed": 2.851
  },
  "copper": {
   "name": "銅",
   "inputs": {
    "copperore": 3.5
   },
   "outputs": {
    "copper": 1
   },
   "opexPerUnit": 76.4,
   "energyShare": 0.12,
   "speed": 1.803
  },
  "copperRefined": {
   "name": "精銅",
   "inputs": {
    "copper": 1.05
   },
   "outputs": {
    "copperRefined": 1
   },
   "opexPerUnit": 230.2,
   "energyShare": 0.12,
   "speed": 0.749
  },
  "cable": {
   "name": "電線・ケーブル",
   "inputs": {
    "copperRefined": 0.8,
    "aluminum": 0.3
   },
   "outputs": {
    "cable": 1
   },
   "opexPerUnit": 463.6,
   "energyShare": 0.12,
   "speed": 3.903
  },
  "refinedRare": {
   "name": "高純度金属",
   "inputs": {
    "rareMetal": 1.2
   },
   "outputs": {
    "refinedRare": 1
   },
   "opexPerUnit": 377.7,
   "energyShare": 0.12,
   "speed": 42.308
  },
  "lithiumCmp": {
   "name": "リチウム化合物",
   "inputs": {
    "lithiumOre": 6
   },
   "outputs": {
    "lithiumCmp": 1
   },
   "opexPerUnit": 4020.9,
   "energyShare": 0.12,
   "speed": 18.051
  },
  "recycledSteel": {
   "name": "再生鉄",
   "inputs": {
    "scrap": 1.2
   },
   "outputs": {
    "recycledSteel": 1
   },
   "opexPerUnit": 38.0,
   "energyShare": 0.12,
   "speed": 36.103
  },
  "recycledAl": {
   "name": "再生アルミ",
   "inputs": {
    "scrap": 1.5
   },
   "outputs": {
    "recycledAl": 1
   },
   "opexPerUnit": 160.3,
   "energyShare": 0.12,
   "speed": 14.251
  }
 },
 "plants": {
  "steelMill": {
   "recipes": [
    "steelPlate",
    "steelSection",
    "steelPipe"
   ],
   "throughput": 25.0
  },
  "eafMill": {
   "recipes": [
    "ecoSteel"
   ],
   "throughput": 20.0
  },
  "hydrogenSteelMill": {
   "recipes": [
    "greenSteel"
   ],
   "throughput": 10.0
  },
  "specialSteelFactory": {
   "recipes": [
    "specialSteel",
    "highAlloy"
   ],
   "throughput": 4.0
  },
  "aluminaRefinery": {
   "recipes": [
    "alumina"
   ],
   "throughput": 15.0
  },
  "aluminumSmelter": {
   "recipes": [
    "aluminum",
    "alSheet",
    "alExtrusion"
   ],
   "throughput": 7.0
  },
  "copperSmelter": {
   "recipes": [
    "copper",
    "copperRefined"
   ],
   "throughput": 4.0
  },
  "cableFactory": {
   "recipes": [
    "cable"
   ],
   "throughput": 2.0
  },
  "rareMetalRefinery": {
   "recipes": [
    "refinedRare",
    "lithiumCmp"
   ],
   "throughput": 2.0
  },
  "recyclingFactory": {
   "recipes": [
    "recycledSteel",
    "recycledAl"
   ],
   "throughput": 10.0
  }
 },
 "buildings": {
  "steelMill": {
   "retired": false,
   "cost": 1500000,
   "fixedPerMonth": 6000,
   "tier": 3
  },
  "eafMill": {
   "retired": false,
   "cost": 1800000,
   "fixedPerMonth": 7200,
   "tier": 3
  },
  "hydrogenSteelMill": {
   "retired": false,
   "cost": 64000000,
   "fixedPerMonth": 256000,
   "tier": 3
  },
  "specialSteelFactory": {
   "retired": false,
   "cost": 48000000,
   "fixedPerMonth": 192000,
   "tier": 3
  },
  "aluminaRefinery": {
   "retired": false,
   "cost": 1600000,
   "fixedPerMonth": 6400,
   "tier": 3
  },
  "aluminumSmelter": {
   "retired": false,
   "cost": 8750000,
   "fixedPerMonth": 35000,
   "tier": 3
  },
  "copperSmelter": {
   "retired": false,
   "cost": 2700000,
   "fixedPerMonth": 10800,
   "tier": 3
  },
  "cableFactory": {
   "retired": false,
   "cost": 15000000,
   "fixedPerMonth": 60000,
   "tier": 3
  },
  "rareMetalRefinery": {
   "retired": false,
   "cost": 120000000,
   "fixedPerMonth": 480000,
   "tier": 3
  },
  "recyclingFactory": {
   "retired": false,
   "cost": 24000000,
   "fixedPerMonth": 96000,
   "tier": 3
  }
 },
 "productOrder": [
  "scrap",
  "steelPlate",
  "steelSection",
  "steelPipe",
  "ecoSteel",
  "greenSteel",
  "specialSteel",
  "highAlloy",
  "alumina",
  "alSheet",
  "alExtrusion",
  "copperRefined",
  "refinedRare",
  "lithiumCmp",
  "recycledSteel",
  "recycledAl"
 ],
 "research": {
  "metal_h2a": {
   "name": "水素還元製鉄の実証",
   "icon": "💧",
   "cost": 6000000,
   "months": 36,
   "desc": "水素還元製鉄所を開けるようになる。グリーン鋼の需要は4割まで。",
   "noLab": true
  },
  "metal_h2b": {
   "name": "水素還元製鉄の商用化",
   "icon": "🌱",
   "cost": 20000000,
   "months": 48,
   "requires": [
    "metal_h2a"
   ],
   "desc": "グリーン鋼の需要が全面に広がる。",
   "noLab": true
  },
  "metal_rare": {
   "name": "レアメタル・リチウムの精製技術",
   "icon": "💎",
   "cost": 8000000,
   "months": 36,
   "desc": "レアメタル精製工場を開けるようになる。",
   "noLab": true
  }
 },
 "segments": {
  "segments": {
   "oil": {
    "name": "石油本部",
    "icon": "🛢️",
    "group": "material"
   },
   "iron": {
    "name": "鉄鋼本部",
    "icon": "🔩",
    "group": "material"
   },
   "nonfe": {
    "name": "非鉄本部",
    "icon": "🥫",
    "group": "material"
   },
   "hv": {
    "name": "高付加価値本部",
    "icon": "💎",
    "group": "product"
   }
  },
  "order": [
   "oil",
   "iron",
   "nonfe",
   "hv"
  ],
  "resources": {
   "crude": "oil",
   "gasoline": "oil",
   "diesel": "oil",
   "naphtha": "oil",
   "heavy": "oil",
   "naturalGas": "oil",
   "ironore": "iron",
   "coal": "iron",
   "steelPlate": "iron",
   "steelSection": "iron",
   "steelPipe": "iron",
   "ecoSteel": "iron",
   "greenSteel": "iron",
   "scrap": "iron",
   "recycledSteel": "iron",
   "bauxite": "nonfe",
   "alumina": "nonfe",
   "aluminum": "nonfe",
   "alSheet": "nonfe",
   "alExtrusion": "nonfe",
   "copperore": "nonfe",
   "copper": "nonfe",
   "copperRefined": "nonfe",
   "cable": "nonfe",
   "recycledAl": "nonfe",
   "specialSteel": "hv",
   "highAlloy": "hv",
   "rareMetal": "hv",
   "refinedRare": "hv",
   "lithiumOre": "hv",
   "lithiumCmp": "hv"
  },
  "buildings": {
   "oilWell": "oil",
   "crudeTank": "oil",
   "refinery": "oil",
   "refineryLarge": "oil",
   "distillation": "oil",
   "tank_gasoline": "oil",
   "tank_diesel": "oil",
   "tank_naphtha": "oil",
   "tank_heavy": "oil",
   "steelMill": "iron",
   "eafMill": "iron",
   "hydrogenSteelMill": "iron",
   "recyclingFactory": "iron",
   "aluminaRefinery": "nonfe",
   "aluminumSmelter": "nonfe",
   "copperSmelter": "nonfe",
   "cableFactory": "nonfe",
   "specialSteelFactory": "hv",
   "rareMetalRefinery": "hv"
  }
 },
 "removeBuildings": [
  "chemPlant",
  "kiln",
  "sawmill",
  "paperMill",
  "detergentFactory",
  "garmentFactory",
  "batteryFactory",
  "polysiliconFactory",
  "ethylenePlant",
  "aromaticsPlant",
  "c1Plant",
  "batteryMaterialsFactory",
  "carbonFiberFactory",
  "fluorineGasFactory",
  "activeIngredientFactory",
  "waferFactory",
  "fab1",
  "fab2",
  "fab3",
  "backendFactory",
  "supercomputerCenter",
  "genericDrugFactory",
  "bioCultureFactory",
  "bioPurifyFactory",
  "inhalerFactory",
  "sterileInjectableFactory",
  "castingForgingFactory",
  "resinMoldingFactory",
  "motorInverterFactory",
  "batteryCellFactory",
  "harnessFactory",
  "bodyFactory",
  "powertrainFactory",
  "ePowertrainFactory",
  "electronicsSensorFactory",
  "hullBlockFactory",
  "engineTurbineFactory",
  "airframeFactory",
  "guidanceElectronicsFactory",
  "preformFactory",
  "opticalCableFactory",
  "opticalPartsFactory",
  "baseStationFactory",
  "networkOpsCenter",
  "trialCenter",
  "gmpFacility",
  "coldChainCenter",
  "inspectionCenter",
  "vehicleLogistics",
  "dealerNetwork",
  "tireFactory",
  "buildmatFactory",
  "carFactory",
  "shipyard",
  "aircraftFactory",
  "semiconductorFactory",
  "pcFactory",
  "pharmaFactory",
  "rocketFactory",
  "munitionsFactory",
  "fineChemPlant",
  "explosivesFactory",
  "colonyFactory",
  "offshoreFactory",
  "aiDefenseFactory",
  "fiberFactory",
  "motorFactory",
  "powerEquipFactory",
  "commGearFactory",
  "satelliteFactory",
  "evFactory"
 ],
 "goal": {
  "projects": [],
  "specGoal": true,
  "share": {
   "items": [
    "specialSteel",
    "highAlloy",
    "refinedRare",
    "copperRefined",
    "lithiumCmp"
   ],
   "min": 0.6,
   "label": "高付加価値品（特殊鋼・高機能合金・高純度金属・リチウム化合物）の売上が全体の6割以上"
  }
 },
 "features": {
  "cluster": {
   "per": 0.03,
   "max": 0.18
  },
  "carbon": {
   "to": 2060,
   "max": 0.1,
   "weights": {
    "steelMill": 1.0,
    "eafMill": 0.35,
    "hydrogenSteelMill": 0.08,
    "specialSteelFactory": 0.5,
    "aluminaRefinery": 0.6,
    "aluminumSmelter": 1.2,
    "copperSmelter": 0.5,
    "recyclingFactory": 0.15,
    "rareMetalRefinery": 0.3,
    "cableFactory": 0.15
   },
   "from": 1990
  },
  "accident": {
   "chance": 0.0012,
   "down": [
    2,
    4
   ],
   "repair": 0.06,
   "insured": 0.3,
   "premium": 6e-05
  }
 }
};
