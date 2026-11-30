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
     "memory1"
    ],
    "resources": [
     "memory1",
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
     "logic2"
    ],
    "resources": [
     "logic2"
    ],
    "tickets": 2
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
     "logic3"
    ],
    "resources": [
     "logic3"
    ],
    "tickets": 2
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
   "color": "#c4ccd4"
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
   "color": "#b0b8c0"
  },
  "memory1": {
   "name": "第1世代メモリ",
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
   "color": "#7a7a90"
  },
  "logic2": {
   "name": "第2世代ロジック",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 23600.0,
   "volatility": 0.05,
   "marketDepth": 1190,
   "color": "#6a6aa0"
  },
  "logic3": {
   "name": "第3世代ロジック",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 27630.0,
   "volatility": 0.055,
   "marketDepth": 850,
   "color": "#5a5ab0"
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
   "basePrice": 49450.0,
   "volatility": 0.05,
   "marketDepth": 765,
   "color": "#404060"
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
   "basePrice": 60588810.0,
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
  "memory1": {
   "name": "第1世代メモリ",
   "inputs": {
    "wafer": 0.5,
    "fineChem": 0.1
   },
   "outputs": {
    "memory1": 1
   },
   "opexPerUnit": 2294.5,
   "energyShare": 0.12,
   "speed": 1.349
  },
  "logic2": {
   "name": "第2世代ロジック",
   "inputs": {
    "wafer": 0.6,
    "fineChem": 0.15
   },
   "outputs": {
    "logic2": 1
   },
   "opexPerUnit": 2600.0,
   "energyShare": 0.12,
   "speed": 2.715
  },
  "logic3": {
   "name": "第3世代ロジック",
   "inputs": {
    "wafer": 0.7,
    "fineChem": 0.2
   },
   "outputs": {
    "logic3": 1
   },
   "opexPerUnit": 2620.9,
   "energyShare": 0.12,
   "speed": 5.943
  },
  "chip": {
   "name": "パッケージ済みチップ",
   "inputs": {
    "logic2": 0.5,
    "memory1": 0.4
   },
   "outputs": {
    "chip": 1
   },
   "opexPerUnit": 5628.0,
   "energyShare": 0.12,
   "speed": 0.992
  },
  "supercomp": {
   "name": "スーパーコンピュータ",
   "inputs": {
    "logic3": 300,
    "chip": 200,
    "memory1": 300
   },
   "outputs": {
    "supercomp": 1
   },
   "opexPerUnit": 7002997.4,
   "energyShare": 0.12,
   "speed": 1.553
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
    "memory1"
   ],
   "throughput": 2.0
  },
  "fab2": {
   "recipes": [
    "logic2"
   ],
   "throughput": 1.5
  },
  "fab3": {
   "recipes": [
    "logic3"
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
  "memory1",
  "logic2",
  "logic3",
  "chip",
  "supercomp",
  "fineChem"
 ],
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
   "memory1": "fab",
   "logic2": "fab",
   "logic3": "fab",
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
