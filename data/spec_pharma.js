// pharma 特化の overlay（tools/calibrate_spec.py が生成。手で書き換えない。調整は表を直して --write）。設計は docs/特化モード設計.md §2。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.pharma.ready = true;
GAME_DATA.specs.pharma.botPlan = [];
GAME_DATA.specs.pharma.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "api": {
    "x": 1100,
    "color": "#2e4057",
    "name": "原薬",
    "icon": "🧪",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "activeIngredientFactory",
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [
     "apiP"
    ],
    "resources": [
     "apiP",
     "fineChem"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "solid": {
    "x": 550,
    "color": "#2e4057",
    "name": "固形製剤",
    "icon": "💊",
    "tier": 3,
    "needs": [
     "api"
    ],
    "buildings": [
     "pharmaFactory"
    ],
    "recipes": [
     "tablet"
    ],
    "resources": [
     "tablet",
     "glass"
    ],
    "tickets": 1
   },
   "gen": {
    "x": 1650,
    "color": "#2e4057",
    "name": "ジェネリック",
    "icon": "🏷️",
    "tier": 3,
    "needs": [
     "api"
    ],
    "buildings": [
     "genericDrugFactory"
    ],
    "recipes": [
     "generic"
    ],
    "resources": [
     "generic"
    ],
    "tickets": 1
   },
   "inh": {
    "x": 366,
    "color": "#2e4057",
    "name": "吸入剤",
    "icon": "🌬️",
    "tier": 4,
    "needs": [
     "solid"
    ],
    "buildings": [
     "inhalerFactory"
    ],
    "recipes": [
     "inhaler"
    ],
    "resources": [
     "inhaler"
    ],
    "tickets": 1
   },
   "cult": {
    "x": 1100,
    "color": "#2e4057",
    "name": "バイオ培養",
    "icon": "🧫",
    "tier": 4,
    "needs": [
     "api"
    ],
    "buildings": [
     "bioCultureFactory"
    ],
    "recipes": [
     "cellCulture"
    ],
    "resources": [
     "cellCulture"
    ],
    "tickets": 1
   },
   "pur": {
    "x": 1833,
    "color": "#2e4057",
    "name": "バイオ精製",
    "icon": "⚗️",
    "tier": 4,
    "needs": [
     "cult"
    ],
    "buildings": [
     "bioPurifyFactory"
    ],
    "recipes": [
     "mAb"
    ],
    "resources": [
     "mAb"
    ],
    "tickets": 1
   },
   "ster": {
    "x": 1100,
    "color": "#2e4057",
    "name": "無菌注射剤",
    "icon": "💉",
    "tier": 5,
    "needs": [
     "solid",
     "pur"
    ],
    "buildings": [
     "sterileInjectableFactory",
     "trialCenter",
     "gmpFacility",
     "coldChainCenter"
    ],
    "recipes": [
     "injectable",
     "biologic"
    ],
    "resources": [
     "injectable",
     "biologic"
    ],
    "tickets": 2
   }
  }
 },
 "resources": {
  "apiP": {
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
   "marketDepth": 850,
   "color": "#d0a0e0"
  },
  "tablet": {
   "name": "錠剤・カプセル",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 8420.0,
   "volatility": 0.03,
   "marketDepth": 1530,
   "color": "#e0b0d0"
  },
  "generic": {
   "name": "ジェネリック錠剤",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 7060.0,
   "volatility": 0.025,
   "marketDepth": 2550,
   "color": "#c0d0e0"
  },
  "inhaler": {
   "name": "吸入剤",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 12000,
   "volatility": 0.035,
   "marketDepth": 850,
   "color": "#a0d0e0"
  },
  "cellCulture": {
   "name": "抗体原液（培養）",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 9000,
   "volatility": 0.05,
   "marketDepth": 680,
   "color": "#80d0a0"
  },
  "mAb": {
   "name": "抗体医薬の原薬",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 24940.0,
   "volatility": 0.05,
   "marketDepth": 510,
   "color": "#60c090"
  },
  "injectable": {
   "name": "注射剤",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 16000,
   "volatility": 0.035,
   "marketDepth": 680,
   "color": "#e0e0a0"
  },
  "biologic": {
   "name": "抗体医薬",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 42000,
   "volatility": 0.05,
   "marketDepth": 340,
   "color": "#e0a060"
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
  "glass": {
   "tier": 3,
   "marketDepth": 36000
  },
  "plastic": {
   "tier": 3,
   "marketDepth": 20000
  }
 },
 "recipes": {
  "apiP": {
   "name": "原薬",
   "inputs": {
    "fineChem": 1.2
   },
   "outputs": {
    "apiP": 1
   },
   "opexPerUnit": 1577.9,
   "energyShare": 0.12,
   "speed": 0.481
  },
  "tablet": {
   "name": "錠剤・カプセル",
   "inputs": {
    "apiP": 0.6,
    "glass": 0.2
   },
   "outputs": {
    "tablet": 1
   },
   "opexPerUnit": 1020.5,
   "energyShare": 0.12,
   "speed": 0.48
  },
  "generic": {
   "name": "ジェネリック錠剤",
   "inputs": {
    "apiP": 0.5,
    "plastic": 0.1
   },
   "outputs": {
    "generic": 1
   },
   "opexPerUnit": 858.3,
   "energyShare": 0.12,
   "speed": 0.334
  },
  "inhaler": {
   "name": "吸入剤",
   "inputs": {
    "apiP": 0.7,
    "plastic": 0.2
   },
   "outputs": {
    "inhaler": 1
   },
   "opexPerUnit": 2418.4,
   "energyShare": 0.12,
   "speed": 1.361
  },
  "cellCulture": {
   "name": "抗体原液（培養）",
   "inputs": {
    "fineChem": 0.8
   },
   "outputs": {
    "cellCulture": 1
   },
   "opexPerUnit": 4326.7,
   "energyShare": 0.12,
   "speed": 1.391
  },
  "mAb": {
   "name": "抗体医薬の原薬",
   "inputs": {
    "cellCulture": 1.1
   },
   "outputs": {
    "mAb": 1
   },
   "opexPerUnit": 2877.7,
   "energyShare": 0.12,
   "speed": 0.944
  },
  "injectable": {
   "name": "注射剤",
   "inputs": {
    "apiP": 0.6,
    "glass": 0.4
   },
   "outputs": {
    "injectable": 1
   },
   "opexPerUnit": 5597.0,
   "energyShare": 0.12,
   "speed": 1.542
  },
  "biologic": {
   "name": "抗体医薬",
   "inputs": {
    "mAb": 0.6,
    "glass": 0.4
   },
   "outputs": {
    "biologic": 1
   },
   "opexPerUnit": 6881.2,
   "energyShare": 0.12,
   "speed": 0.584
  }
 },
 "plants": {
  "activeIngredientFactory": {
   "recipes": [
    "apiP"
   ],
   "throughput": 4.0
  },
  "pharmaFactory": {
   "recipes": [
    "tablet"
   ],
   "throughput": 3.0
  },
  "genericDrugFactory": {
   "recipes": [
    "generic"
   ],
   "throughput": 6.0
  },
  "inhalerFactory": {
   "recipes": [
    "inhaler"
   ],
   "throughput": 1.5
  },
  "bioCultureFactory": {
   "recipes": [
    "cellCulture"
   ],
   "throughput": 2.0
  },
  "bioPurifyFactory": {
   "recipes": [
    "mAb"
   ],
   "throughput": 1.2
  },
  "sterileInjectableFactory": {
   "recipes": [
    "injectable",
    "biologic"
   ],
   "throughput": 1.5
  }
 },
 "buildings": {
  "activeIngredientFactory": {
   "retired": false,
   "cost": 6000000,
   "fixedPerMonth": 24000,
   "tier": 3
  },
  "pharmaFactory": {
   "retired": false,
   "cost": 6000000,
   "fixedPerMonth": 24000,
   "tier": 3
  },
  "genericDrugFactory": {
   "retired": false,
   "cost": 7000000,
   "fixedPerMonth": 28000,
   "tier": 3
  },
  "inhalerFactory": {
   "retired": false,
   "cost": 12000000,
   "fixedPerMonth": 48000,
   "tier": 3
  },
  "bioCultureFactory": {
   "retired": false,
   "cost": 14000000,
   "fixedPerMonth": 56000,
   "tier": 3
  },
  "bioPurifyFactory": {
   "retired": false,
   "cost": 16000000,
   "fixedPerMonth": 64000,
   "tier": 3
  },
  "sterileInjectableFactory": {
   "retired": false,
   "cost": 18000000,
   "fixedPerMonth": 72000,
   "tier": 3
  }
 },
 "productOrder": [
  "apiP",
  "tablet",
  "generic",
  "inhaler",
  "cellCulture",
  "mAb",
  "injectable",
  "biologic",
  "fineChem"
 ],
 "segments": {
  "segments": {
   "oil": {
    "name": "石油本部",
    "icon": "🛢️",
    "group": "material"
   },
   "apiseg": {
    "name": "原薬本部",
    "icon": "🧪",
    "group": "material"
   },
   "drug": {
    "name": "製剤本部",
    "icon": "💊",
    "group": "product"
   }
  },
  "order": [
   "oil",
   "apiseg",
   "drug"
  ],
  "resources": {
   "crude": "oil",
   "gasoline": "oil",
   "diesel": "oil",
   "naphtha": "oil",
   "heavy": "oil",
   "naturalGas": "oil",
   "fineChem": "apiseg",
   "apiP": "apiseg",
   "cellCulture": "apiseg",
   "mAb": "apiseg",
   "tablet": "drug",
   "generic": "drug",
   "inhaler": "drug",
   "injectable": "drug",
   "biologic": "drug",
   "glass": "drug",
   "plastic": "drug"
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
   "activeIngredientFactory": "apiseg",
   "bioCultureFactory": "apiseg",
   "bioPurifyFactory": "apiseg",
   "pharmaFactory": "drug",
   "genericDrugFactory": "drug",
   "inhalerFactory": "drug",
   "sterileInjectableFactory": "drug",
   "trialCenter": "drug",
   "gmpFacility": "drug",
   "coldChainCenter": "drug"
  }
 },
 "removeBuildings": [
  "chemPlant",
  "steelMill",
  "aluminumSmelter",
  "copperSmelter",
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
  "projects": []
 }
};
