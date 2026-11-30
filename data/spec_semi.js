// semi 特化の overlay（tools/calibrate_spec.py が生成。手で書き換えない。調整は表を直して --write）。設計は docs/特化モード設計.md §2。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.semi.ready = true;
GAME_DATA.specs.semi.botPlan = [];
GAME_DATA.specs.semi.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "silicon": {
    "x": 1100,
    "color": "#1d1d1d",
    "name": "シリコン",
    "icon": "🧱",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "kiln",
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [
     "silicon"
    ],
    "resources": [
     "silicon",
     "silica"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "hps": {
    "x": 550,
    "color": "#1d1d1d",
    "name": "高純度シリコン",
    "icon": "💠",
    "tier": 3,
    "needs": [
     "silicon"
    ],
    "buildings": [
     "polysiliconFactory"
    ],
    "recipes": [
     "hpSilicon"
    ],
    "resources": [
     "hpSilicon"
    ],
    "tickets": 1
   },
   "waf": {
    "x": 1650,
    "color": "#1d1d1d",
    "name": "ウエハ",
    "icon": "💿",
    "tier": 3,
    "needs": [
     "hps"
    ],
    "buildings": [
     "waferFactory"
    ],
    "recipes": [
     "wafer"
    ],
    "resources": [
     "wafer"
    ],
    "tickets": 1
   },
   "f1": {
    "x": 366,
    "color": "#1d1d1d",
    "name": "第1世代ファブ",
    "icon": "💾",
    "tier": 4,
    "needs": [
     "waf"
    ],
    "buildings": [
     "fab1"
    ],
    "recipes": [
     "chipG1",
     "chipG2"
    ],
    "resources": [
     "chipG1",
     "chipG2",
     "fineChem"
    ],
    "tickets": 1
   },
   "f2": {
    "x": 1100,
    "color": "#1d1d1d",
    "name": "第2世代ファブ",
    "icon": "🖥️",
    "tier": 4,
    "needs": [
     "f1"
    ],
    "buildings": [
     "fab2"
    ],
    "recipes": [
     "chipG3",
     "chipG4"
    ],
    "resources": [
     "chipG3",
     "chipG4"
    ],
    "tickets": 2,
    "research": "semi_g3c"
   },
   "back": {
    "x": 1833,
    "color": "#1d1d1d",
    "name": "後工程",
    "icon": "📦",
    "tier": 4,
    "needs": [
     "f1"
    ],
    "buildings": [
     "backendFactory"
    ],
    "recipes": [
     "chip"
    ],
    "resources": [
     "chip"
    ],
    "tickets": 1
   },
   "f3": {
    "x": 550,
    "color": "#1d1d1d",
    "name": "第3世代ファブ",
    "icon": "🧠",
    "tier": 5,
    "needs": [
     "f2",
     "back"
    ],
    "buildings": [
     "fab3"
    ],
    "recipes": [
     "chipG5",
     "chipG6"
    ],
    "resources": [
     "chipG5",
     "chipG6"
    ],
    "tickets": 2,
    "research": "semi_g5c"
   },
   "sc": {
    "x": 1650,
    "color": "#1d1d1d",
    "name": "スーパーコンピュータ",
    "icon": "🖧",
    "tier": 5,
    "needs": [
     "f3"
    ],
    "buildings": [
     "supercomputerCenter"
    ],
    "recipes": [
     "supercomp"
    ],
    "resources": [
     "supercomp"
    ],
    "tickets": 3
   }
  }
 },
 "resources": {
  "silicon": {
   "name": "シリコン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 2000,
   "volatility": 0.04,
   "marketDepth": 5100,
   "color": "#b0b8c0"
  },
  "hpSilicon": {
   "name": "高純度シリコン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 6050.0,
   "volatility": 0.04,
   "marketDepth": 2550,
   "color": "#c4ccd4",
   "cycle": {
    "period": 4,
    "amp": 0.2,
    "phase": 0.0
   }
  },
  "wafer": {
   "name": "ウエハ",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 15240.0,
   "volatility": 0.045,
   "marketDepth": 2040,
   "color": "#b0b8c0",
   "cycle": {
    "period": 4,
    "amp": 0.2,
    "phase": 0.0
   }
  },
  "chipG1": {
   "name": "第1世代チップ（1μm級）",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 19570.0,
   "volatility": 0.05,
   "marketDepth": 1530,
   "color": "#7a7a90",
   "cycle": {
    "period": 4,
    "amp": 0.4,
    "phase": 0.0
   },
   "obsolete": {
    "year": 1985,
    "years": 10,
    "floor": 0.35,
    "note": "第2世代"
   }
  },
  "chipG2": {
   "name": "第2世代チップ（サブミクロン）",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 21570.0,
   "volatility": 0.05,
   "marketDepth": 1360,
   "color": "#707096",
   "cycle": {
    "period": 4,
    "amp": 0.25,
    "phase": 1.0
   },
   "obsolete": {
    "year": 1995,
    "years": 10,
    "floor": 0.35,
    "note": "第3世代"
   }
  },
  "chipG3": {
   "name": "第3世代チップ（130〜45nm）",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 23570.0,
   "volatility": 0.05,
   "marketDepth": 1190,
   "color": "#6a6aa0",
   "cycle": {
    "period": 4,
    "amp": 0.4,
    "phase": 0.0
   },
   "obsolete": {
    "year": 2005,
    "years": 10,
    "floor": 0.35,
    "note": "第4世代"
   }
  },
  "chipG4": {
   "name": "第4世代チップ（32〜14nm）",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 25560.0,
   "volatility": 0.05,
   "marketDepth": 935,
   "color": "#6464aa",
   "cycle": {
    "period": 4,
    "amp": 0.25,
    "phase": 1.0
   },
   "obsolete": {
    "year": 2015,
    "years": 10,
    "floor": 0.35,
    "note": "第5世代"
   }
  },
  "chipG5": {
   "name": "第5世代チップ（10〜3nm・EUV）",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 30000,
   "volatility": 0.05,
   "marketDepth": 765,
   "color": "#5a5ab0",
   "cycle": {
    "period": 4,
    "amp": 0.4,
    "phase": 0.0
   },
   "obsolete": {
    "year": 2028,
    "years": 10,
    "floor": 0.35,
    "note": "第6世代"
   }
  },
  "chipG6": {
   "name": "第6世代チップ（2nm以下・GAA）",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 42000,
   "volatility": 0.05,
   "marketDepth": 595,
   "color": "#4c4cc0",
   "cycle": {
    "period": 4,
    "amp": 0.25,
    "phase": 1.0
   }
  },
  "chip": {
   "name": "パッケージ済みチップ",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 51430.0,
   "volatility": 0.05,
   "marketDepth": 765,
   "color": "#404060",
   "cycle": {
    "period": 4,
    "amp": 0.3,
    "phase": 0.0
   }
  },
  "supercomp": {
   "name": "スーパーコンピュータ",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 80329930.0,
   "volatility": 0.03,
   "marketDepth": 5,
   "color": "#303050"
  },
  "fineChem": {
   "name": "ファインケミカル",
   "unit": "t",
   "kind": "raw",
   "tier": 3,
   "canBuy": true,
   "canSell": false,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 1500,
   "volatility": 0.03,
   "marketDepth": 1000000,
   "color": "#d9a0c9",
   "lot": 200
  },
  "silica": {
   "tier": 3,
   "marketDepth": 20000000
  }
 },
 "recipes": {
  "silicon": {
   "name": "シリコン",
   "inputs": {
    "silica": 2.2
   },
   "outputs": {
    "silicon": 1
   },
   "opexPerUnit": 1264.3,
   "energyShare": 0.12,
   "speed": 0.258
  },
  "hpSilicon": {
   "name": "高純度シリコン",
   "inputs": {
    "silicon": 1.2
   },
   "outputs": {
    "hpSilicon": 1
   },
   "opexPerUnit": 734.3,
   "energyShare": 0.12,
   "speed": 0.771
  },
  "wafer": {
   "name": "ウエハ",
   "inputs": {
    "hpSilicon": 1.0
   },
   "outputs": {
    "wafer": 1
   },
   "opexPerUnit": 1837.0,
   "energyShare": 0.12,
   "speed": 0.689
  },
  "chipG1": {
   "name": "第1世代チップ",
   "inputs": {
    "wafer": 0.5,
    "fineChem": 0.1
   },
   "outputs": {
    "chipG1": 1
   },
   "opexPerUnit": 2294.5,
   "energyShare": 0.12,
   "speed": 1.349
  },
  "chipG2": {
   "name": "第2世代チップ",
   "inputs": {
    "wafer": 0.55,
    "fineChem": 0.12
   },
   "outputs": {
    "chipG2": 1
   },
   "opexPerUnit": 2528.2,
   "energyShare": 0.12,
   "speed": 1.224,
   "research": "semi_g2c"
  },
  "chipG3": {
   "name": "第3世代チップ",
   "inputs": {
    "wafer": 0.6,
    "fineChem": 0.14
   },
   "outputs": {
    "chipG3": 1
   },
   "opexPerUnit": 2600.2,
   "energyShare": 0.12,
   "speed": 2.718
  },
  "chipG4": {
   "name": "第4世代チップ",
   "inputs": {
    "wafer": 0.65,
    "fineChem": 0.16
   },
   "outputs": {
    "chipG4": 1
   },
   "opexPerUnit": 2749.6,
   "energyShare": 0.12,
   "speed": 2.517,
   "research": "semi_g4c"
  },
  "chipG5": {
   "name": "第5世代チップ",
   "inputs": {
    "wafer": 0.7,
    "fineChem": 0.18
   },
   "outputs": {
    "chipG5": 1
   },
   "opexPerUnit": 4075.9,
   "energyShare": 0.12,
   "speed": 5.48
  },
  "chipG6": {
   "name": "第6世代チップ",
   "inputs": {
    "wafer": 0.75,
    "fineChem": 0.2
   },
   "outputs": {
    "chipG6": 1
   },
   "opexPerUnit": 10439.3,
   "energyShare": 0.12,
   "speed": 3.898,
   "research": "semi_g6c"
  },
  "chip": {
   "name": "パッケージ済みチップ",
   "inputs": {
    "chipG3": 0.5,
    "chipG2": 0.4
   },
   "outputs": {
    "chip": 1
   },
   "opexPerUnit": 5877.0,
   "energyShare": 0.12,
   "speed": 0.953
  },
  "supercomp": {
   "name": "スーパーコンピュータ",
   "inputs": {
    "chipG6": 300,
    "chip": 200,
    "chipG5": 300
   },
   "outputs": {
    "supercomp": 1
   },
   "opexPerUnit": 9284723.0,
   "energyShare": 0.12,
   "speed": 1.171
  }
 },
 "plants": {
  "kiln": {
   "recipes": [
    "silicon"
   ],
   "throughput": 6.0
  },
  "polysiliconFactory": {
   "recipes": [
    "hpSilicon"
   ],
   "throughput": 3.0
  },
  "waferFactory": {
   "recipes": [
    "wafer"
   ],
   "throughput": 3.0
  },
  "fab1": {
   "recipes": [
    "chipG1",
    "chipG2"
   ],
   "throughput": 2.0
  },
  "fab2": {
   "recipes": [
    "chipG3",
    "chipG4"
   ],
   "throughput": 1.5
  },
  "fab3": {
   "recipes": [
    "chipG5",
    "chipG6"
   ],
   "throughput": 1.0
  },
  "backendFactory": {
   "recipes": [
    "chip"
   ],
   "throughput": 2.0
  },
  "supercomputerCenter": {
   "recipes": [
    "supercomp"
   ],
   "throughput": 0.003
  }
 },
 "buildings": {
  "kiln": {
   "retired": false,
   "cost": 2000000,
   "fixedPerMonth": 8000,
   "tier": 3
  },
  "polysiliconFactory": {
   "retired": false,
   "cost": 8000000,
   "fixedPerMonth": 32000,
   "tier": 3
  },
  "waferFactory": {
   "retired": false,
   "cost": 18000000,
   "fixedPerMonth": 72000,
   "tier": 3
  },
  "fab1": {
   "retired": false,
   "cost": 30000000,
   "fixedPerMonth": 120000,
   "tier": 3
  },
  "fab2": {
   "retired": false,
   "cost": 54000000,
   "fixedPerMonth": 216000,
   "tier": 3
  },
  "fab3": {
   "retired": false,
   "cost": 90000000,
   "fixedPerMonth": 360000,
   "tier": 3
  },
  "backendFactory": {
   "retired": false,
   "cost": 48000000,
   "fixedPerMonth": 192000,
   "tier": 3
  },
  "supercomputerCenter": {
   "retired": false,
   "cost": 160000000,
   "fixedPerMonth": 640000,
   "tier": 3
  }
 },
 "productOrder": [
  "silicon",
  "hpSilicon",
  "wafer",
  "chipG1",
  "chipG2",
  "chipG3",
  "chipG4",
  "chipG5",
  "chipG6",
  "chip",
  "supercomp",
  "fineChem"
 ],
 "research": {
  "semi_g2a": {
   "name": "第2世代（サブミクロン）：基礎研究",
   "icon": "🔬",
   "cost": 1000000,
   "months": 11,
   "desc": "第2世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "noLab": true
  },
  "semi_g2b": {
   "name": "第2世代（サブミクロン）：工程開発",
   "icon": "⚙️",
   "cost": 1800000,
   "months": 14,
   "desc": "第2世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g2a"
   ],
   "noLab": true
  },
  "semi_g2c": {
   "name": "第2世代（サブミクロン）：量産立ち上げ",
   "icon": "🏭",
   "cost": 1200000,
   "months": 11,
   "desc": "第2世代チップが作れるようになる。",
   "requires": [
    "semi_g2b"
   ],
   "noLab": true
  },
  "semi_g3a": {
   "name": "第3世代（130〜45nm）：基礎研究",
   "icon": "🔬",
   "cost": 2500000,
   "months": 14,
   "desc": "第3世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g2c"
   ],
   "noLab": true
  },
  "semi_g3b": {
   "name": "第3世代（130〜45nm）：工程開発",
   "icon": "⚙️",
   "cost": 4500000,
   "months": 19,
   "desc": "第3世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g3a"
   ],
   "noLab": true
  },
  "semi_g3c": {
   "name": "第3世代（130〜45nm）：量産立ち上げ",
   "icon": "🏭",
   "cost": 3000000,
   "months": 15,
   "desc": "第3世代チップが作れるようになる。",
   "requires": [
    "semi_g3b"
   ],
   "noLab": true
  },
  "semi_g4a": {
   "name": "第4世代（32〜14nm）：基礎研究",
   "icon": "🔬",
   "cost": 6000000,
   "months": 18,
   "desc": "第4世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g3c"
   ],
   "noLab": true
  },
  "semi_g4b": {
   "name": "第4世代（32〜14nm）：工程開発",
   "icon": "⚙️",
   "cost": 10800000,
   "months": 24,
   "desc": "第4世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g4a"
   ],
   "noLab": true
  },
  "semi_g4c": {
   "name": "第4世代（32〜14nm）：量産立ち上げ",
   "icon": "🏭",
   "cost": 7200000,
   "months": 18,
   "desc": "第4世代チップが作れるようになる。",
   "requires": [
    "semi_g4b"
   ],
   "noLab": true
  },
  "semi_g5a": {
   "name": "第5世代（10〜3nm（EUV））：基礎研究",
   "icon": "🔬",
   "cost": 13750000,
   "months": 22,
   "desc": "第5世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g4c"
   ],
   "noLab": true
  },
  "semi_g5b": {
   "name": "第5世代（10〜3nm（EUV））：工程開発",
   "icon": "⚙️",
   "cost": 24750000,
   "months": 29,
   "desc": "第5世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g5a"
   ],
   "noLab": true
  },
  "semi_g5c": {
   "name": "第5世代（10〜3nm（EUV））：量産立ち上げ",
   "icon": "🏭",
   "cost": 16500000,
   "months": 21,
   "desc": "第5世代チップが作れるようになる。",
   "requires": [
    "semi_g5b"
   ],
   "noLab": true
  },
  "semi_g6a": {
   "name": "第6世代（2nm以下（GAA））：基礎研究",
   "icon": "🔬",
   "cost": 30000000,
   "months": 25,
   "desc": "第6世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g5c"
   ],
   "noLab": true
  },
  "semi_g6b": {
   "name": "第6世代（2nm以下（GAA））：工程開発",
   "icon": "⚙️",
   "cost": 54000000,
   "months": 34,
   "desc": "第6世代の開発の途中。量産立ち上げまで終えると、チップが作れる。",
   "requires": [
    "semi_g6a"
   ],
   "noLab": true
  },
  "semi_g6c": {
   "name": "第6世代（2nm以下（GAA））：量産立ち上げ",
   "icon": "🏭",
   "cost": 36000000,
   "months": 25,
   "desc": "第6世代チップが作れるようになる。",
   "requires": [
    "semi_g6b"
   ],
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
   "mat": {
    "name": "素材本部",
    "icon": "🧱",
    "group": "material"
   },
   "fab": {
    "name": "ファブ本部",
    "icon": "💾",
    "group": "product"
   }
  },
  "order": [
   "oil",
   "mat",
   "fab"
  ],
  "resources": {
   "crude": "oil",
   "gasoline": "oil",
   "diesel": "oil",
   "naphtha": "oil",
   "heavy": "oil",
   "naturalGas": "oil",
   "silica": "mat",
   "silicon": "mat",
   "hpSilicon": "mat",
   "wafer": "mat",
   "fineChem": "mat",
   "chipG1": "fab",
   "chipG2": "fab",
   "chipG3": "fab",
   "chipG4": "fab",
   "chipG5": "fab",
   "chipG6": "fab",
   "chip": "fab",
   "supercomp": "fab"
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
   "kiln": "mat",
   "polysiliconFactory": "mat",
   "waferFactory": "mat",
   "fab1": "fab",
   "fab2": "fab",
   "fab3": "fab",
   "backendFactory": "fab",
   "supercomputerCenter": "fab"
  }
 },
 "removeBuildings": [
  "chemPlant",
  "steelMill",
  "aluminumSmelter",
  "copperSmelter",
  "sawmill",
  "paperMill",
  "detergentFactory",
  "garmentFactory",
  "batteryFactory",
  "ethylenePlant",
  "aromaticsPlant",
  "c1Plant",
  "batteryMaterialsFactory",
  "carbonFiberFactory",
  "fluorineGasFactory",
  "activeIngredientFactory",
  "eafMill",
  "hydrogenSteelMill",
  "specialSteelFactory",
  "aluminaRefinery",
  "rareMetalRefinery",
  "recyclingFactory",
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
  "cableFactory",
  "fiberFactory",
  "motorFactory",
  "powerEquipFactory",
  "commGearFactory",
  "satelliteFactory",
  "evFactory"
 ],
 "goal": {
  "projects": [
   "supercomp"
  ],
  "specGoal": true
 }
};
