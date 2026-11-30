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
    "tickets": 2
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
    "tickets": 2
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
   "marketDepth": 3544,
   "color": "#5aa07a"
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
   "marketDepth": 1530,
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
   "marketDepth": 850,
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
   "marketDepth": 747,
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
   "marketDepth": 510,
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
   "marketDepth": 5100,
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
   "marketDepth": 4250,
   "color": "#9aaab0"
  },
  "copperore": {
   "tier": 3
  },
  "copper": {
   "tier": 3,
   "basePrice": 710.0,
   "marketDepth": 1500
  },
  "lithiumOre": {
   "tier": 3
  },
  "ironore": {
   "tier": 3
  },
  "aluminum": {
   "tier": 3,
   "basePrice": 354.0,
   "marketDepth": 2400
  },
  "rareMetal": {
   "tier": 3
  },
  "coal": {
   "tier": 3
  },
  "cable": {
   "tier": 3,
   "basePrice": 4060.0,
   "marketDepth": 3000
  },
  "bauxite": {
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
   "opexPerUnit": 85.5,
   "energyShare": 0.12,
   "speed": 0.531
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
   "opexPerUnit": 73.6,
   "energyShare": 0.12,
   "speed": 0.607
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
   "opexPerUnit": 96.2,
   "energyShare": 0.12,
   "speed": 0.474
  },
  "ecoSteel": {
   "name": "電炉鋼",
   "inputs": {
    "scrap": 1.1
   },
   "outputs": {
    "ecoSteel": 1
   },
   "opexPerUnit": 60.5,
   "energyShare": 0.12,
   "speed": 0.834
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
   "speed": 4.2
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
   "opexPerUnit": 525.9,
   "energyShare": 0.12,
   "speed": 1.928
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
   "opexPerUnit": 921.4,
   "energyShare": 0.12,
   "speed": 1.234
  },
  "alumina": {
   "name": "アルミナ",
   "inputs": {
    "bauxite": 2.0
   },
   "outputs": {
    "alumina": 1
   },
   "opexPerUnit": 6.0,
   "energyShare": 0.12,
   "speed": 4.257
  },
  "aluminum": {
   "name": "アルミ",
   "inputs": {
    "alumina": 1.9
   },
   "outputs": {
    "aluminum": 1
   },
   "opexPerUnit": 120.3,
   "energyShare": 0.12,
   "speed": 1.61
  },
  "alSheet": {
   "name": "アルミ板",
   "inputs": {
    "aluminum": 1.05
   },
   "outputs": {
    "alSheet": 1
   },
   "opexPerUnit": 115.6,
   "energyShare": 0.12,
   "speed": 0.665
  },
  "alExtrusion": {
   "name": "アルミ押出材",
   "inputs": {
    "aluminum": 1.05
   },
   "outputs": {
    "alExtrusion": 1
   },
   "opexPerUnit": 114.9,
   "energyShare": 0.12,
   "speed": 0.665
  },
  "copper": {
   "name": "銅",
   "inputs": {
    "copperore": 3.5
   },
   "outputs": {
    "copper": 1
   },
   "opexPerUnit": 82.9,
   "energyShare": 0.12,
   "speed": 0.998
  },
  "copperRefined": {
   "name": "精銅",
   "inputs": {
    "copper": 1.05
   },
   "outputs": {
    "copperRefined": 1
   },
   "opexPerUnit": 232.7,
   "energyShare": 0.12,
   "speed": 0.417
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
   "opexPerUnit": 502.8,
   "energyShare": 0.12,
   "speed": 0.537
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
   "speed": 4.429
  },
  "lithiumCmp": {
   "name": "リチウム化合物",
   "inputs": {
    "lithiumOre": 6
   },
   "outputs": {
    "lithiumCmp": 1
   },
   "opexPerUnit": 4172.1,
   "energyShare": 0.12,
   "speed": 1.827
  },
  "recycledSteel": {
   "name": "再生鉄",
   "inputs": {
    "scrap": 1.2
   },
   "outputs": {
    "recycledSteel": 1
   },
   "opexPerUnit": 39.4,
   "energyShare": 0.12,
   "speed": 4.962
  },
  "recycledAl": {
   "name": "再生アルミ",
   "inputs": {
    "scrap": 1.5
   },
   "outputs": {
    "recycledAl": 1
   },
   "opexPerUnit": 172.4,
   "energyShare": 0.12,
   "speed": 1.886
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
   "cost": 8000000,
   "fixedPerMonth": 32000,
   "tier": 3
  },
  "specialSteelFactory": {
   "retired": false,
   "cost": 6000000,
   "fixedPerMonth": 24000,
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
   "cost": 2500000,
   "fixedPerMonth": 10000,
   "tier": 3
  },
  "copperSmelter": {
   "retired": false,
   "cost": 1800000,
   "fixedPerMonth": 7200,
   "tier": 3
  },
  "cableFactory": {
   "retired": false,
   "cost": 2500000,
   "fixedPerMonth": 10000,
   "tier": 3
  },
  "rareMetalRefinery": {
   "retired": false,
   "cost": 15000000,
   "fixedPerMonth": 60000,
   "tier": 3
  },
  "recyclingFactory": {
   "retired": false,
   "cost": 4000000,
   "fixedPerMonth": 16000,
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
  "projects": []
 }
};
