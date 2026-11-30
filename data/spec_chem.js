// chem 特化の overlay（tools/calibrate_spec.py が生成。手で書き換えない。調整は表を直して --write）。設計は docs/特化モード設計.md §2。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.chem.ready = true;
GAME_DATA.specs.chem.botPlan = [{"type": "warehouse_bulk"}, {"type": "ethylenePlant", "recipe": "ethylene"}, {"type": "ethylenePlant", "recipe": "propylene"}, {"type": "aromaticsPlant", "recipe": "benzene"}, {"type": "c1Plant", "recipe": "ammonia"}, {"type": "chemPlant", "recipe": "plastic"}, {"type": "chemPlant", "recipe": "glycol"}, {"type": "chemPlant", "recipe": "styrene"}, {"type": "chemPlant", "recipe": "rubber"}, {"type": "warehouse_goods"}, {"type": "chemPlant", "recipe": "surfactant"}, {"type": "detergentFactory"}, {"type": "fineChemPlant", "recipe": "fineChem"}, {"type": "tireFactory"}, {"type": "chemPlant", "recipe": "acrylonitrile"}, {"type": "chemPlant", "recipe": "fiber"}, {"type": "garmentFactory"}, {"type": "fineChemPlant", "recipe": "hpChem"}, {"type": "fluorineGasFactory", "recipe": "etchGas"}, {"type": "activeIngredientFactory", "recipe": "api"}, {"type": "carbonFiberFactory"}, {"type": "batteryMaterialsFactory", "recipe": "cathode"}];
GAME_DATA.specs.chem.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "ethylene": {
    "x": 420,
    "color": "#4a8fb7",
    "name": "エチレン",
    "icon": "🛢️",
    "tier": 2,
    "legacyTier": 3,
    "auto": true,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "ethylenePlant",
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [
     "ethylene",
     "propylene",
     "butadiene"
    ],
    "resources": [
     "ethylene",
     "propylene",
     "butadiene"
    ]
   },
   "aromatics": {
    "x": 900,
    "color": "#b5834a",
    "name": "芳香族",
    "icon": "⚗️",
    "tier": 2,
    "legacyTier": 3,
    "auto": true,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "aromaticsPlant"
    ],
    "recipes": [
     "benzene",
     "toluene",
     "xylene"
    ],
    "resources": [
     "benzene",
     "toluene",
     "xylene"
    ]
   },
   "c1": {
    "x": 1380,
    "color": "#5ba86a",
    "name": "C1",
    "icon": "🧪",
    "tier": 2,
    "legacyTier": 3,
    "auto": true,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "c1Plant"
    ],
    "recipes": [
     "methanol",
     "ammonia",
     "urea",
     "fertilizer"
    ],
    "resources": [
     "methanol",
     "ammonia",
     "urea",
     "fertilizer",
     "naturalGas"
    ]
   },
   "deriv": {
    "x": 660,
    "color": "#6a4c93",
    "name": "誘導品",
    "icon": "🧬",
    "tier": 3,
    "tickets": 1,
    "needs": [
     "ethylene",
     "aromatics"
    ],
    "buildings": [
     "chemPlant"
    ],
    "recipes": [
     "glycol",
     "vinyl",
     "styrene",
     "acrylonitrile",
     "phenol",
     "plastic",
     "rubber",
     "surfactant",
     "fiber"
    ],
    "resources": [
     "glycol",
     "vinyl",
     "styrene",
     "acrylonitrile",
     "phenol",
     "plastic",
     "rubber",
     "surfactant",
     "fiber"
    ],
    "supply": {
     "building": "chemPlant",
     "recipe": "plastic"
    }
   },
   "fine": {
    "x": 1100,
    "color": "#8a6d3b",
    "name": "精密化学",
    "icon": "🧪",
    "tier": 3,
    "tickets": 1,
    "needs": [
     "aromatics",
     "ethylene"
    ],
    "buildings": [
     "fineChemPlant"
    ],
    "recipes": [
     "fineChem",
     "photoresist",
     "hpChem",
     "cmp"
    ],
    "resources": [
     "fineChem",
     "photoresist",
     "hpChem",
     "cmp",
     "silica"
    ],
    "supply": {
     "building": "fineChemPlant",
     "recipe": "fineChem"
    }
   },
   "detergent": {
    "x": 330,
    "color": "#6bb3d9",
    "name": "洗剤・化粧品",
    "icon": "🧴",
    "tier": 4,
    "tickets": 1,
    "needs": [
     "deriv"
    ],
    "buildings": [
     "detergentFactory"
    ],
    "recipes": [
     "detergent"
    ],
    "resources": [
     "detergent"
    ]
   },
   "tire": {
    "x": 560,
    "color": "#3b3b44",
    "name": "タイヤ",
    "icon": "🛞",
    "tier": 4,
    "tickets": 1,
    "needs": [
     "deriv"
    ],
    "buildings": [
     "tireFactory"
    ],
    "recipes": [
     "tire"
    ],
    "resources": [
     "tire"
    ]
   },
   "clothing": {
    "x": 780,
    "color": "#d98ba0",
    "name": "衣料",
    "icon": "👕",
    "tier": 4,
    "tickets": 1,
    "needs": [
     "deriv"
    ],
    "buildings": [
     "garmentFactory"
    ],
    "recipes": [
     "clothing"
    ],
    "resources": [
     "clothing"
    ]
   },
   "explo": {
    "x": 1560,
    "color": "#b5334a",
    "name": "火薬",
    "icon": "💥",
    "tier": 4,
    "tickets": 1,
    "needs": [
     "aromatics",
     "c1"
    ],
    "buildings": [
     "explosivesFactory"
    ],
    "recipes": [
     "explosive"
    ],
    "resources": [
     "explosive"
    ],
    "supply": {
     "building": "explosivesFactory",
     "recipe": "explosive"
    }
   },
   "fluorine": {
    "x": 1100,
    "color": "#c9b84a",
    "name": "フッ素・特殊ガス",
    "icon": "🫧",
    "tier": 4,
    "tickets": 2,
    "needs": [
     "fine"
    ],
    "buildings": [
     "fluorineGasFactory"
    ],
    "recipes": [
     "etchGas",
     "specialGas"
    ],
    "resources": [
     "etchGas",
     "specialGas",
     "fluorite"
    ],
    "research": "chem_ultra1"
   },
   "bmat": {
    "x": 1340,
    "color": "#e0b43c",
    "name": "電池材料",
    "icon": "🔋",
    "tier": 5,
    "tickets": 2,
    "needs": [
     "fine",
     "fluorine"
    ],
    "buildings": [
     "batteryMaterialsFactory"
    ],
    "recipes": [
     "cathode",
     "anode",
     "electrolyte"
    ],
    "resources": [
     "cathode",
     "anode",
     "electrolyte",
     "lithium"
    ],
    "research": "chem_batt1"
   },
   "cfiber": {
    "x": 620,
    "color": "#505058",
    "name": "炭素繊維",
    "icon": "🧶",
    "tier": 5,
    "tickets": 2,
    "needs": [
     "deriv"
    ],
    "buildings": [
     "carbonFiberFactory"
    ],
    "recipes": [
     "carbonFiber"
    ],
    "resources": [
     "carbonFiber"
    ],
    "research": "chem_cf"
   },
   "active": {
    "x": 900,
    "color": "#7aa05a",
    "name": "原薬・農薬",
    "icon": "🌾",
    "tier": 5,
    "tickets": 2,
    "needs": [
     "fine",
     "deriv"
    ],
    "buildings": [
     "activeIngredientFactory"
    ],
    "recipes": [
     "api",
     "agrochem"
    ],
    "resources": [
     "api",
     "agrochem"
    ]
   }
  }
 },
 "resources": {
  "ethylene": {
   "name": "エチレン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 320,
   "volatility": 0.03,
   "marketDepth": 10200,
   "color": "#7fb8d9"
  },
  "propylene": {
   "name": "プロピレン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 300,
   "volatility": 0.03,
   "marketDepth": 8500,
   "color": "#8fa6d9"
  },
  "butadiene": {
   "name": "ブタジエン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 420,
   "volatility": 0.04,
   "marketDepth": 5100,
   "color": "#9a8fd9"
  },
  "benzene": {
   "name": "ベンゼン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 330,
   "volatility": 0.035,
   "marketDepth": 8500,
   "color": "#d9b57f"
  },
  "toluene": {
   "name": "トルエン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 300,
   "volatility": 0.035,
   "marketDepth": 6800,
   "color": "#d9a07f"
  },
  "xylene": {
   "name": "キシレン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 310,
   "volatility": 0.035,
   "marketDepth": 6800,
   "color": "#d98f7f"
  },
  "methanol": {
   "name": "メタノール",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 230,
   "volatility": 0.03,
   "marketDepth": 13600,
   "color": "#a0d9a8"
  },
  "ammonia": {
   "name": "アンモニア",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 260,
   "volatility": 0.03,
   "marketDepth": 11900,
   "color": "#b8e0d0"
  },
  "urea": {
   "name": "尿素",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 440.0,
   "volatility": 0.025,
   "marketDepth": 10200,
   "color": "#e0e0b0"
  },
  "fertilizer": {
   "name": "肥料",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 750.0,
   "volatility": 0.025,
   "marketDepth": 10200,
   "color": "#b8d98a"
  },
  "glycol": {
   "name": "EO・グリコール",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 810.0,
   "volatility": 0.03,
   "marketDepth": 5950,
   "color": "#79c9c0"
  },
  "vinyl": {
   "name": "塩ビ原料",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 560.0,
   "volatility": 0.03,
   "marketDepth": 7650,
   "color": "#c9c979"
  },
  "styrene": {
   "name": "スチレン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 910.0,
   "volatility": 0.035,
   "marketDepth": 5440,
   "color": "#c99979"
  },
  "acrylonitrile": {
   "name": "アクリロニトリル",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 1080.0,
   "volatility": 0.035,
   "marketDepth": 4760,
   "color": "#c979a0"
  },
  "phenol": {
   "name": "フェノール",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 970.0,
   "volatility": 0.035,
   "marketDepth": 5100,
   "color": "#a079c9"
  },
  "fineChem": {
   "name": "ファインケミカル",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 1500,
   "volatility": 0.03,
   "marketDepth": 2720,
   "color": "#d9a0c9"
  },
  "photoresist": {
   "name": "フォトレジスト",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 4200,
   "volatility": 0.05,
   "marketDepth": 1190,
   "color": "#e06a6a",
   "depthByResearch": [
    {
     "research": "chem_ultra1",
     "mul": 0.5
    },
    {
     "research": "chem_ultra2",
     "mul": 1.0
    }
   ]
  },
  "hpChem": {
   "name": "高純度薬品",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 2910.0,
   "volatility": 0.04,
   "marketDepth": 1530,
   "color": "#6ac9e0",
   "depthByResearch": [
    {
     "research": "chem_ultra1",
     "mul": 0.5
    },
    {
     "research": "chem_ultra2",
     "mul": 1.0
    }
   ]
  },
  "cmp": {
   "name": "CMPスラリー",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 3000,
   "volatility": 0.04,
   "marketDepth": 1360,
   "color": "#7ae0b0",
   "depthByResearch": [
    {
     "research": "chem_ultra1",
     "mul": 0.5
    },
    {
     "research": "chem_ultra2",
     "mul": 1.0
    }
   ]
  },
  "etchGas": {
   "name": "エッチングガス",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 6500,
   "volatility": 0.05,
   "marketDepth": 680,
   "color": "#e0d06a",
   "depthByResearch": [
    {
     "research": "chem_ultra1",
     "mul": 0.5
    },
    {
     "research": "chem_ultra2",
     "mul": 1.0
    }
   ]
  },
  "specialGas": {
   "name": "特殊ガス",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 5200,
   "volatility": 0.05,
   "marketDepth": 680,
   "color": "#c0e06a",
   "depthByResearch": [
    {
     "research": "chem_ultra1",
     "mul": 0.5
    },
    {
     "research": "chem_ultra2",
     "mul": 1.0
    }
   ]
  },
  "cathode": {
   "name": "正極材",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 5450.0,
   "volatility": 0.05,
   "marketDepth": 1352,
   "color": "#e0b43c",
   "depthByResearch": [
    {
     "research": "chem_batt1",
     "mul": 0.5
    },
    {
     "research": "chem_batt2",
     "mul": 1.0
    }
   ]
  },
  "anode": {
   "name": "負極材",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 3400,
   "volatility": 0.045,
   "marketDepth": 2167,
   "color": "#a0a0a8",
   "depthByResearch": [
    {
     "research": "chem_batt1",
     "mul": 0.5
    },
    {
     "research": "chem_batt2",
     "mul": 1.0
    }
   ]
  },
  "electrolyte": {
   "name": "電解液",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 7170.0,
   "volatility": 0.045,
   "marketDepth": 1028,
   "color": "#9ad0e0",
   "depthByResearch": [
    {
     "research": "chem_batt1",
     "mul": 0.5
    },
    {
     "research": "chem_batt2",
     "mul": 1.0
    }
   ]
  },
  "carbonFiber": {
   "name": "炭素繊維",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 9000,
   "volatility": 0.04,
   "marketDepth": 1023,
   "color": "#404048"
  },
  "api": {
   "name": "原薬",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 5500,
   "volatility": 0.04,
   "marketDepth": 1675,
   "color": "#d0a0e0"
  },
  "agrochem": {
   "name": "農薬",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 4240.0,
   "volatility": 0.035,
   "marketDepth": 2172,
   "color": "#90c070"
  },
  "fluorite": {
   "name": "蛍石",
   "unit": "t",
   "kind": "raw",
   "tier": 3,
   "canBuy": true,
   "canSell": false,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 180,
   "volatility": 0.03,
   "marketDepth": 1000000,
   "color": "#a8e0c8",
   "lot": 200
  },
  "plastic": {
   "basePrice": 1100,
   "marketDepth": 8500,
   "tier": 3
  },
  "rubber": {
   "basePrice": 950.0,
   "marketDepth": 5950,
   "tier": 3
  },
  "surfactant": {
   "basePrice": 1020.0,
   "marketDepth": 5950,
   "tier": 3
  },
  "fiber": {
   "basePrice": 2180.0,
   "marketDepth": 3740,
   "tier": 3
  },
  "detergent": {
   "basePrice": 2600,
   "marketDepth": 2550,
   "tier": 3
  },
  "tire": {
   "basePrice": 2600,
   "marketDepth": 3740,
   "tier": 3
  },
  "clothing": {
   "basePrice": 4800,
   "marketDepth": 1190,
   "tier": 3
  },
  "explosive": {
   "basePrice": 2800,
   "marketDepth": 1530,
   "tier": 3
  },
  "silica": {
   "tier": 3
  },
  "lithium": {
   "tier": 3
  },
  "naturalGas": {
   "tier": 3
  },
  "naphtha": {
   "tier": 3
  }
 },
 "recipes": {
  "ethylene": {
   "name": "エチレン",
   "inputs": {
    "naphtha": 6
   },
   "outputs": {
    "ethylene": 1
   },
   "opexPerUnit": 172.3,
   "energyShare": 0.12,
   "speed": 0.781
  },
  "propylene": {
   "name": "プロピレン",
   "inputs": {
    "naphtha": 6
   },
   "outputs": {
    "propylene": 1
   },
   "opexPerUnit": 159.2,
   "energyShare": 0.12,
   "speed": 0.835
  },
  "butadiene": {
   "name": "ブタジエン",
   "inputs": {
    "naphtha": 7
   },
   "outputs": {
    "butadiene": 1
   },
   "opexPerUnit": 229.0,
   "energyShare": 0.12,
   "speed": 0.598
  },
  "benzene": {
   "name": "ベンゼン",
   "inputs": {
    "naphtha": 6
   },
   "outputs": {
    "benzene": 1
   },
   "opexPerUnit": 179.5,
   "energyShare": 0.12,
   "speed": 0.539
  },
  "toluene": {
   "name": "トルエン",
   "inputs": {
    "naphtha": 6
   },
   "outputs": {
    "toluene": 1
   },
   "opexPerUnit": 160.1,
   "energyShare": 0.12,
   "speed": 0.594
  },
  "xylene": {
   "name": "キシレン",
   "inputs": {
    "naphtha": 6
   },
   "outputs": {
    "xylene": 1
   },
   "opexPerUnit": 166.5,
   "energyShare": 0.12,
   "speed": 0.574
  },
  "methanol": {
   "name": "メタノール",
   "inputs": {
    "naturalGas": 4
   },
   "outputs": {
    "methanol": 1
   },
   "opexPerUnit": 41.4,
   "energyShare": 0.12,
   "speed": 0.827
  },
  "ammonia": {
   "name": "アンモニア",
   "inputs": {
    "naturalGas": 4.5
   },
   "outputs": {
    "ammonia": 1
   },
   "opexPerUnit": 47.4,
   "energyShare": 0.12,
   "speed": 0.732
  },
  "urea": {
   "name": "尿素",
   "inputs": {
    "ammonia": 0.6,
    "naturalGas": 1
   },
   "outputs": {
    "urea": 1
   },
   "opexPerUnit": 51.6,
   "energyShare": 0.12,
   "speed": 0.432
  },
  "fertilizer": {
   "name": "肥料",
   "inputs": {
    "urea": 0.5,
    "ammonia": 0.3
   },
   "outputs": {
    "fertilizer": 1
   },
   "opexPerUnit": 91.9,
   "energyShare": 0.12,
   "speed": 0.253
  },
  "glycol": {
   "name": "EO・グリコール",
   "inputs": {
    "ethylene": 1.0
   },
   "outputs": {
    "glycol": 1
   },
   "opexPerUnit": 100.0,
   "energyShare": 0.12,
   "speed": 0.54
  },
  "vinyl": {
   "name": "塩ビ原料",
   "inputs": {
    "ethylene": 0.7
   },
   "outputs": {
    "vinyl": 1
   },
   "opexPerUnit": 65.3,
   "energyShare": 0.12,
   "speed": 0.781
  },
  "styrene": {
   "name": "スチレン",
   "inputs": {
    "ethylene": 0.3,
    "benzene": 0.8
   },
   "outputs": {
    "styrene": 1
   },
   "opexPerUnit": 111.8,
   "energyShare": 0.12,
   "speed": 0.48
  },
  "acrylonitrile": {
   "name": "アクリロニトリル",
   "inputs": {
    "propylene": 1.0,
    "ammonia": 0.5
   },
   "outputs": {
    "acrylonitrile": 1
   },
   "opexPerUnit": 129.3,
   "energyShare": 0.12,
   "speed": 0.405
  },
  "phenol": {
   "name": "フェノール",
   "inputs": {
    "benzene": 0.8,
    "propylene": 0.4
   },
   "outputs": {
    "phenol": 1
   },
   "opexPerUnit": 118.8,
   "energyShare": 0.12,
   "speed": 0.451
  },
  "plastic": {
   "name": "プラスチック",
   "inputs": {
    "ethylene": 0.6,
    "propylene": 0.3
   },
   "outputs": {
    "plastic": 1
   },
   "opexPerUnit": 334.7,
   "energyShare": 0.12,
   "speed": 0.396
  },
  "rubber": {
   "name": "合成ゴム",
   "inputs": {
    "butadiene": 0.9
   },
   "outputs": {
    "rubber": 1
   },
   "opexPerUnit": 114.4,
   "energyShare": 0.12,
   "speed": 0.46
  },
  "surfactant": {
   "name": "界面活性剤",
   "inputs": {
    "glycol": 0.5
   },
   "outputs": {
    "surfactant": 1
   },
   "opexPerUnit": 124.1,
   "energyShare": 0.12,
   "speed": 0.428
  },
  "fiber": {
   "name": "合成繊維",
   "inputs": {
    "glycol": 0.4,
    "acrylonitrile": 0.5
   },
   "outputs": {
    "fiber": 1
   },
   "opexPerUnit": 269.1,
   "energyShare": 0.12,
   "speed": 0.2
  },
  "fineChem": {
   "name": "ファインケミカル",
   "inputs": {
    "xylene": 0.5,
    "phenol": 0.3,
    "toluene": 0.3
   },
   "outputs": {
    "fineChem": 1
   },
   "opexPerUnit": 247.3,
   "energyShare": 0.12,
   "speed": 0.885
  },
  "photoresist": {
   "name": "フォトレジスト",
   "inputs": {
    "fineChem": 0.9,
    "styrene": 0.3
   },
   "outputs": {
    "photoresist": 1
   },
   "opexPerUnit": 543.5,
   "energyShare": 0.12,
   "speed": 0.315
  },
  "hpChem": {
   "name": "高純度薬品",
   "inputs": {
    "fineChem": 0.7,
    "ammonia": 0.4
   },
   "outputs": {
    "hpChem": 1
   },
   "opexPerUnit": 335.2,
   "energyShare": 0.12,
   "speed": 0.455
  },
  "cmp": {
   "name": "CMPスラリー",
   "inputs": {
    "fineChem": 0.6,
    "silica": 0.5
   },
   "outputs": {
    "cmp": 1
   },
   "opexPerUnit": 714.8,
   "energyShare": 0.12,
   "speed": 0.442
  },
  "etchGas": {
   "name": "エッチングガス",
   "inputs": {
    "fluorite": 1.0,
    "hpChem": 0.3
   },
   "outputs": {
    "etchGas": 1
   },
   "opexPerUnit": 2594.2,
   "energyShare": 0.12,
   "speed": 1.417
  },
  "specialGas": {
   "name": "特殊ガス",
   "inputs": {
    "fluorite": 0.8,
    "hpChem": 0.2
   },
   "outputs": {
    "specialGas": 1
   },
   "opexPerUnit": 2175.1,
   "energyShare": 0.12,
   "speed": 1.8
  },
  "detergent": {
   "name": "洗剤・化粧品",
   "inputs": {
    "surfactant": 0.5,
    "plastic": 0.1
   },
   "outputs": {
    "detergent": 1
   },
   "opexPerUnit": 846.2,
   "energyShare": 0.12,
   "speed": 0.777
  },
  "tire": {
   "name": "タイヤ",
   "inputs": {
    "rubber": 0.6
   },
   "outputs": {
    "tire": 1
   },
   "opexPerUnit": 916.3,
   "energyShare": 0.12,
   "speed": 0.387
  },
  "clothing": {
   "name": "衣料",
   "inputs": {
    "fiber": 0.2
   },
   "outputs": {
    "clothing": 1
   },
   "opexPerUnit": 2476.9,
   "energyShare": 0.12,
   "speed": 0.877
  },
  "explosive": {
   "name": "火薬",
   "inputs": {
    "toluene": 0.5,
    "ammonia": 0.3
   },
   "outputs": {
    "explosive": 1
   },
   "opexPerUnit": 1478.1,
   "energyShare": 0.12,
   "speed": 0.361
  },
  "cathode": {
   "name": "正極材",
   "inputs": {
    "lithium": 0.4,
    "hpChem": 0.3
   },
   "outputs": {
    "cathode": 1
   },
   "opexPerUnit": 403.7,
   "energyShare": 0.12,
   "speed": 5.341
  },
  "anode": {
   "name": "負極材",
   "inputs": {
    "fineChem": 0.5,
    "benzene": 0.3
   },
   "outputs": {
    "anode": 1
   },
   "opexPerUnit": 897.3,
   "energyShare": 0.12,
   "speed": 8.561
  },
  "electrolyte": {
   "name": "電解液",
   "inputs": {
    "hpChem": 0.8,
    "specialGas": 0.1
   },
   "outputs": {
    "electrolyte": 1
   },
   "opexPerUnit": 528.0,
   "energyShare": 0.12,
   "speed": 4.06
  },
  "carbonFiber": {
   "name": "炭素繊維",
   "inputs": {
    "acrylonitrile": 1.8
   },
   "outputs": {
    "carbonFiber": 1
   },
   "opexPerUnit": 2766.6,
   "energyShare": 0.12,
   "speed": 8.085
  },
  "api": {
   "name": "原薬",
   "inputs": {
    "fineChem": 1.2
   },
   "outputs": {
    "api": 1
   },
   "opexPerUnit": 901.2,
   "energyShare": 0.12,
   "speed": 9.923
  },
  "agrochem": {
   "name": "農薬",
   "inputs": {
    "fineChem": 0.8,
    "phenol": 0.5
   },
   "outputs": {
    "agrochem": 1
   },
   "opexPerUnit": 311.2,
   "energyShare": 0.12,
   "speed": 12.872
  }
 },
 "plants": {
  "ethylenePlant": {
   "recipes": [
    "ethylene",
    "propylene",
    "butadiene"
   ],
   "throughput": 20.0
  },
  "aromaticsPlant": {
   "recipes": [
    "benzene",
    "toluene",
    "xylene"
   ],
   "throughput": 14.0
  },
  "c1Plant": {
   "recipes": [
    "methanol",
    "ammonia",
    "urea",
    "fertilizer"
   ],
   "throughput": 18.0
  },
  "chemPlant": {
   "recipes": [
    "glycol",
    "vinyl",
    "styrene",
    "acrylonitrile",
    "phenol",
    "plastic",
    "rubber",
    "surfactant",
    "fiber"
   ],
   "throughput": 10.0
  },
  "fineChemPlant": {
   "recipes": [
    "fineChem",
    "photoresist",
    "hpChem",
    "cmp"
   ],
   "throughput": 8.0
  },
  "fluorineGasFactory": {
   "recipes": [
    "etchGas",
    "specialGas"
   ],
   "throughput": 4.0
  },
  "detergentFactory": {
   "recipes": [
    "detergent"
   ],
   "throughput": 3.0
  },
  "tireFactory": {
   "recipes": [
    "tire"
   ],
   "throughput": 4.0
  },
  "garmentFactory": {
   "recipes": [
    "clothing"
   ],
   "throughput": 1.2
  },
  "explosivesFactory": {
   "recipes": [
    "explosive"
   ],
   "throughput": 4.0
  },
  "batteryMaterialsFactory": {
   "recipes": [
    "cathode",
    "anode",
    "electrolyte"
   ],
   "throughput": 3.0
  },
  "carbonFiberFactory": {
   "recipes": [
    "carbonFiber"
   ],
   "throughput": 1.5
  },
  "activeIngredientFactory": {
   "recipes": [
    "api",
    "agrochem"
   ],
   "throughput": 2.0
  }
 },
 "buildings": {
  "ethylenePlant": {
   "retired": false,
   "cost": 3200000,
   "fixedPerMonth": 12800,
   "tier": 3
  },
  "aromaticsPlant": {
   "retired": false,
   "cost": 1600000,
   "fixedPerMonth": 6400,
   "tier": 3
  },
  "c1Plant": {
   "retired": false,
   "cost": 2200000,
   "fixedPerMonth": 8800,
   "tier": 3
  },
  "chemPlant": {
   "retired": false,
   "cost": 2500000,
   "fixedPerMonth": 10000,
   "tier": 3
  },
  "fineChemPlant": {
   "retired": false,
   "cost": 6000000,
   "fixedPerMonth": 24000,
   "tier": 3
  },
  "fluorineGasFactory": {
   "retired": false,
   "cost": 20000000,
   "fixedPerMonth": 80000,
   "tier": 3
  },
  "detergentFactory": {
   "retired": false,
   "cost": 3000000,
   "fixedPerMonth": 12000,
   "tier": 3
  },
  "tireFactory": {
   "retired": false,
   "cost": 2000000,
   "fixedPerMonth": 8000,
   "tier": 3
  },
  "garmentFactory": {
   "retired": false,
   "cost": 2500000,
   "fixedPerMonth": 10000,
   "tier": 3
  },
  "explosivesFactory": {
   "retired": false,
   "cost": 2000000,
   "fixedPerMonth": 8000,
   "tier": 3
  },
  "batteryMaterialsFactory": {
   "retired": false,
   "cost": 40000000,
   "fixedPerMonth": 160000,
   "tier": 3
  },
  "carbonFiberFactory": {
   "retired": false,
   "cost": 50000000,
   "fixedPerMonth": 200000,
   "tier": 3
  },
  "activeIngredientFactory": {
   "retired": false,
   "cost": 50000000,
   "fixedPerMonth": 200000,
   "tier": 3
  }
 },
 "productOrder": [
  "ethylene",
  "propylene",
  "butadiene",
  "benzene",
  "toluene",
  "xylene",
  "methanol",
  "ammonia",
  "urea",
  "fertilizer",
  "glycol",
  "vinyl",
  "styrene",
  "acrylonitrile",
  "phenol",
  "fineChem",
  "photoresist",
  "hpChem",
  "cmp",
  "etchGas",
  "specialGas",
  "cathode",
  "anode",
  "electrolyte",
  "carbonFiber",
  "api",
  "agrochem",
  "fluorite"
 ],
 "research": {
  "chem_ultra1": {
   "name": "超高純度化技術",
   "icon": "🔬",
   "cost": 4000000,
   "months": 30,
   "desc": "フッ素・特殊ガスの工場を開けるようになる。半導体向けの薬品・ガスの需要が半分まで広がる。",
   "noLab": true
  },
  "chem_ultra2": {
   "name": "半導体グレードの量産",
   "icon": "💠",
   "cost": 14000000,
   "months": 48,
   "requires": [
    "chem_ultra1"
   ],
   "desc": "半導体向けの薬品・ガスの需要が全面に広がる。",
   "noLab": true
  },
  "chem_batt1": {
   "name": "電池材料の開発",
   "icon": "🔋",
   "cost": 6000000,
   "months": 36,
   "desc": "電池材料の工場を開けるようになる。電池材料の需要は半分まで。",
   "noLab": true
  },
  "chem_batt2": {
   "name": "車載電池の量産",
   "icon": "🚙",
   "cost": 18000000,
   "months": 48,
   "requires": [
    "chem_batt1"
   ],
   "desc": "電池材料の需要が全面に広がる。",
   "noLab": true
  },
  "chem_cf": {
   "name": "炭素繊維の量産技術",
   "icon": "🧵",
   "cost": 8000000,
   "months": 36,
   "desc": "炭素繊維の工場を開けるようになる。",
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
   "basic": {
    "name": "基礎化学本部",
    "icon": "🧪",
    "group": "material"
   },
   "deriv": {
    "name": "誘導品本部",
    "icon": "🧬",
    "group": "material"
   },
   "func": {
    "name": "機能性材料本部",
    "icon": "💠",
    "group": "material"
   },
   "life": {
    "name": "生活・ライフサイエンス本部",
    "icon": "🧴",
    "group": "product"
   }
  },
  "order": [
   "oil",
   "basic",
   "deriv",
   "func",
   "life"
  ],
  "resources": {
   "crude": "oil",
   "gasoline": "oil",
   "diesel": "oil",
   "naphtha": "oil",
   "heavy": "oil",
   "naturalGas": "oil",
   "ethylene": "basic",
   "propylene": "basic",
   "butadiene": "basic",
   "benzene": "basic",
   "toluene": "basic",
   "xylene": "basic",
   "methanol": "basic",
   "ammonia": "basic",
   "urea": "basic",
   "fertilizer": "basic",
   "fluorite": "basic",
   "glycol": "deriv",
   "vinyl": "deriv",
   "styrene": "deriv",
   "acrylonitrile": "deriv",
   "phenol": "deriv",
   "plastic": "deriv",
   "rubber": "deriv",
   "surfactant": "deriv",
   "fiber": "deriv",
   "fineChem": "func",
   "photoresist": "func",
   "hpChem": "func",
   "cmp": "func",
   "etchGas": "func",
   "specialGas": "func",
   "silica": "func",
   "lithium": "func",
   "cathode": "func",
   "anode": "func",
   "electrolyte": "func",
   "carbonFiber": "func",
   "detergent": "life",
   "clothing": "life",
   "tire": "life",
   "explosive": "life",
   "api": "life",
   "agrochem": "life"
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
   "ethylenePlant": "basic",
   "aromaticsPlant": "basic",
   "c1Plant": "basic",
   "chemPlant": "deriv",
   "fineChemPlant": "func",
   "fluorineGasFactory": "func",
   "batteryMaterialsFactory": "func",
   "carbonFiberFactory": "func",
   "detergentFactory": "life",
   "garmentFactory": "life",
   "tireFactory": "life",
   "explosivesFactory": "life",
   "activeIngredientFactory": "life"
  }
 },
 "removeBuildings": [
  "steelMill",
  "aluminumSmelter",
  "copperSmelter",
  "kiln",
  "sawmill",
  "paperMill",
  "batteryFactory",
  "polysiliconFactory",
  "eafMill",
  "hydrogenSteelMill",
  "specialSteelFactory",
  "aluminaRefinery",
  "rareMetalRefinery",
  "recyclingFactory",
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
  "buildmatFactory",
  "carFactory",
  "shipyard",
  "aircraftFactory",
  "semiconductorFactory",
  "pcFactory",
  "pharmaFactory",
  "rocketFactory",
  "munitionsFactory",
  "colonyFactory",
  "offshoreFactory",
  "aiDefenseFactory",
  "cableFactory",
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
    "fineChem",
    "photoresist",
    "hpChem",
    "cmp",
    "etchGas",
    "specialGas",
    "cathode",
    "anode",
    "electrolyte",
    "carbonFiber",
    "api",
    "agrochem"
   ],
   "min": 0.6,
   "label": "機能性材料・ライフサイエンス・アグリの売上が全体の6割以上"
  }
 },
 "features": {
  "cluster": {
   "per": 0.03,
   "max": 0.18
  },
  "carbon": {
   "to": 2050,
   "max": 0.22,
   "weights": {
    "ethylenePlant": 1.0,
    "aromaticsPlant": 0.9,
    "c1Plant": 1.0,
    "chemPlant": 0.6,
    "fineChemPlant": 0.3,
    "fluorineGasFactory": 0.4,
    "tireFactory": 0.3,
    "explosivesFactory": 0.4,
    "carbonFiberFactory": 0.5,
    "batteryMaterialsFactory": 0.3,
    "detergentFactory": 0.2,
    "garmentFactory": 0.2,
    "activeIngredientFactory": 0.3
   },
   "from": 1990
  },
  "accident": {
   "chance": 0.0015,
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
