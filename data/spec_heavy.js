// heavy 特化の overlay（tools/calibrate_spec.py が生成。手で書き換えない。調整は表を直して --write）。設計は docs/特化モード設計.md §2。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.heavy.ready = true;
GAME_DATA.specs.heavy.botPlan = [];
GAME_DATA.specs.heavy.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "hull": {
    "x": 1100,
    "color": "#7c8aa0",
    "name": "船体ブロック",
    "icon": "🚢",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "hullBlockFactory",
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [
     "hullBlock"
    ],
    "resources": [
     "hullBlock",
     "steel"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "eng": {
    "x": 366,
    "color": "#7c8aa0",
    "name": "エンジン・タービン",
    "icon": "🌀",
    "tier": 3,
    "needs": [
     "hull"
    ],
    "buildings": [
     "engineTurbineFactory"
    ],
    "recipes": [
     "gasTurbine",
     "marineEngine",
     "aeroEngine",
     "rocketEngine"
    ],
    "resources": [
     "gasTurbine",
     "marineEngine",
     "aeroEngine",
     "rocketEngine",
     "alloy"
    ],
    "tickets": 1
   },
   "airf": {
    "x": 1100,
    "color": "#7c8aa0",
    "name": "機体構造",
    "icon": "✈️",
    "tier": 3,
    "needs": [
     "hull"
    ],
    "buildings": [
     "airframeFactory"
    ],
    "recipes": [
     "airframe"
    ],
    "resources": [
     "airframe",
     "aluminum",
     "carbonFiber"
    ],
    "tickets": 1
   },
   "guid": {
    "x": 1833,
    "color": "#7c8aa0",
    "name": "誘導電子",
    "icon": "🎯",
    "tier": 3,
    "needs": [
     "hull"
    ],
    "buildings": [
     "guidanceElectronicsFactory"
    ],
    "recipes": [
     "guidance"
    ],
    "resources": [
     "guidance",
     "semiconductor",
     "commGear"
    ],
    "tickets": 1
   },
   "shipn": {
    "x": 220,
    "color": "#7c8aa0",
    "name": "造船",
    "icon": "⚓",
    "tier": 4,
    "needs": [
     "eng"
    ],
    "buildings": [
     "shipyard"
    ],
    "recipes": [
     "ship"
    ],
    "resources": [
     "ship"
    ],
    "tickets": 1
   },
   "pwr": {
    "x": 660,
    "color": "#7c8aa0",
    "name": "発電・送電設備",
    "icon": "🌬️",
    "tier": 4,
    "needs": [
     "eng"
    ],
    "buildings": [
     "powerEquipFactory"
    ],
    "recipes": [
     "powerEquip"
    ],
    "resources": [
     "powerEquip",
     "copper"
    ],
    "tickets": 1
   },
   "air": {
    "x": 1100,
    "color": "#7c8aa0",
    "name": "航空機",
    "icon": "🛩️",
    "tier": 4,
    "needs": [
     "eng",
     "airf",
     "guid"
    ],
    "buildings": [
     "aircraftFactory"
    ],
    "recipes": [
     "aircraft"
    ],
    "resources": [
     "aircraft"
    ],
    "tickets": 2
   },
   "rock": {
    "x": 1540,
    "color": "#7c8aa0",
    "name": "ロケット",
    "icon": "🚀",
    "tier": 4,
    "needs": [
     "eng",
     "airf",
     "guid"
    ],
    "buildings": [
     "rocketFactory"
    ],
    "recipes": [
     "rocket"
    ],
    "resources": [
     "rocket"
    ],
    "tickets": 2
   },
   "wpn": {
    "x": 1980,
    "color": "#7c8aa0",
    "name": "兵器",
    "icon": "🎖️",
    "tier": 4,
    "needs": [
     "guid"
    ],
    "buildings": [
     "munitionsFactory"
    ],
    "recipes": [
     "weapon"
    ],
    "resources": [
     "weapon",
     "explosive"
    ],
    "tickets": 1
   },
   "off": {
    "x": 550,
    "color": "#7c8aa0",
    "name": "洋上プラットフォーム",
    "icon": "🛢️",
    "tier": 5,
    "needs": [
     "shipn",
     "pwr"
    ],
    "buildings": [
     "offshoreFactory"
    ],
    "recipes": [
     "offshore"
    ],
    "resources": [
     "offshore"
    ],
    "tickets": 3
   },
   "aid": {
    "x": 1650,
    "color": "#7c8aa0",
    "name": "AI防衛システム",
    "icon": "🛡️",
    "tier": 5,
    "needs": [
     "guid",
     "wpn",
     "rock",
     "pwr"
    ],
    "buildings": [
     "aiDefenseFactory"
    ],
    "recipes": [
     "aiDefense"
    ],
    "resources": [
     "aiDefense"
    ],
    "tickets": 3
   }
  }
 },
 "resources": {
  "hullBlock": {
   "name": "船体ブロック",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 2200,
   "volatility": 0.03,
   "marketDepth": 2040,
   "color": "#7c8aa0"
  },
  "gasTurbine": {
   "name": "ガスタービン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 60000,
   "volatility": 0.03,
   "marketDepth": 255,
   "color": "#a0a8b8"
  },
  "marineEngine": {
   "name": "舶用エンジン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 45000,
   "volatility": 0.03,
   "marketDepth": 255,
   "color": "#90a0a8"
  },
  "aeroEngine": {
   "name": "航空エンジン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 90000,
   "volatility": 0.035,
   "marketDepth": 170,
   "color": "#b0b0c0"
  },
  "rocketEngine": {
   "name": "ロケットエンジン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 150000,
   "volatility": 0.04,
   "marketDepth": 102,
   "color": "#c0a0a0"
  },
  "airframe": {
   "name": "機体構造",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 80000,
   "volatility": 0.03,
   "marketDepth": 204,
   "color": "#c0c8d8"
  },
  "guidance": {
   "name": "誘導電子",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 25000,
   "volatility": 0.04,
   "marketDepth": 510,
   "color": "#6a7aa0"
  },
  "carbonFiber": {
   "name": "炭素繊維",
   "unit": "t",
   "kind": "raw",
   "tier": 3,
   "canBuy": true,
   "canSell": false,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 9000,
   "volatility": 0.04,
   "marketDepth": 1000000,
   "color": "#404048",
   "lot": 200
  },
  "rocket": {
   "tier": 3,
   "basePrice": 2400000.0,
   "marketDepth": 3
  },
  "weapon": {
   "tier": 3,
   "basePrice": 8250.0,
   "marketDepth": 900
  },
  "semiconductor": {
   "tier": 3,
   "marketDepth": 10400
  },
  "ship": {
   "tier": 3,
   "basePrice": 2778830.0,
   "marketDepth": 2
  },
  "aluminum": {
   "tier": 3,
   "marketDepth": 48000
  },
  "copper": {
   "tier": 3,
   "marketDepth": 30000
  },
  "offshore": {
   "tier": 3,
   "basePrice": 24000000.0,
   "marketDepth": 20
  },
  "alloy": {
   "tier": 3,
   "marketDepth": 16000
  },
  "explosive": {
   "tier": 3,
   "marketDepth": 8000
  },
  "commGear": {
   "tier": 3,
   "marketDepth": 18000
  },
  "steel": {
   "tier": 3,
   "marketDepth": 160000
  },
  "powerEquip": {
   "tier": 3,
   "basePrice": 76660.0,
   "marketDepth": 150
  },
  "aircraft": {
   "tier": 3,
   "basePrice": 1500000.0,
   "marketDepth": 4
  },
  "aiDefense": {
   "tier": 3,
   "basePrice": 120000000.0,
   "marketDepth": 20
  }
 },
 "recipes": {
  "hullBlock": {
   "name": "船体ブロック",
   "inputs": {
    "steel": 1.0
   },
   "outputs": {
    "hullBlock": 1
   },
   "opexPerUnit": 1260.9,
   "energyShare": 0.12,
   "speed": 5.637
  },
  "gasTurbine": {
   "name": "ガスタービン",
   "inputs": {
    "alloy": 1.2,
    "steel": 2.0
   },
   "outputs": {
    "gasTurbine": 1
   },
   "opexPerUnit": 36512.9,
   "energyShare": 0.12,
   "speed": 0.877
  },
  "marineEngine": {
   "name": "舶用エンジン",
   "inputs": {
    "steel": 3.0,
    "alloy": 0.3
   },
   "outputs": {
    "marineEngine": 1
   },
   "opexPerUnit": 27684.8,
   "energyShare": 0.12,
   "speed": 1.174
  },
  "aeroEngine": {
   "name": "航空エンジン",
   "inputs": {
    "alloy": 1.6,
    "aluminum": 0.3
   },
   "outputs": {
    "aeroEngine": 1
   },
   "opexPerUnit": 55189.4,
   "energyShare": 0.12,
   "speed": 0.585
  },
  "rocketEngine": {
   "name": "ロケットエンジン",
   "inputs": {
    "alloy": 1.8,
    "explosive": 0.5
   },
   "outputs": {
    "rocketEngine": 1
   },
   "opexPerUnit": 92457.5,
   "energyShare": 0.12,
   "speed": 0.351
  },
  "airframe": {
   "name": "機体構造",
   "inputs": {
    "aluminum": 1.5,
    "carbonFiber": 0.3
   },
   "outputs": {
    "airframe": 1
   },
   "opexPerUnit": 47044.1,
   "energyShare": 0.12,
   "speed": 1.099
  },
  "guidance": {
   "name": "誘導電子",
   "inputs": {
    "semiconductor": 0.3,
    "commGear": 0.1,
    "copper": 0.2
   },
   "outputs": {
    "guidance": 1
   },
   "opexPerUnit": 14133.9,
   "energyShare": 0.12,
   "speed": 0.702
  },
  "ship": {
   "name": "船舶",
   "inputs": {
    "hullBlock": 400,
    "marineEngine": 2,
    "steel": 1500
   },
   "outputs": {
    "ship": 1
   },
   "opexPerUnit": 205605.5,
   "energyShare": 0.12,
   "speed": 6.182
  },
  "powerEquip": {
   "name": "発電・送電設備",
   "inputs": {
    "gasTurbine": 0.5,
    "steel": 3.0,
    "copper": 0.4
   },
   "outputs": {
    "powerEquip": 1
   },
   "opexPerUnit": 8563.3,
   "energyShare": 0.12,
   "speed": 1.158
  },
  "aircraft": {
   "name": "航空機",
   "inputs": {
    "airframe": 1.0,
    "aeroEngine": 0.8,
    "guidance": 0.6
   },
   "outputs": {
    "aircraft": 1
   },
   "opexPerUnit": 663630.0,
   "energyShare": 0.12,
   "speed": 6.719
  },
  "rocket": {
   "name": "ロケット",
   "inputs": {
    "rocketEngine": 1.0,
    "airframe": 0.6,
    "guidance": 0.8
   },
   "outputs": {
    "rocket": 1
   },
   "opexPerUnit": 1125276.0,
   "energyShare": 0.12,
   "speed": 6.999
  },
  "weapon": {
   "name": "兵器",
   "inputs": {
    "steel": 1.0,
    "alloy": 0.5,
    "guidance": 0.1,
    "explosive": 0.4
   },
   "outputs": {
    "weapon": 1
   },
   "opexPerUnit": 914.1,
   "energyShare": 0.12,
   "speed": 1.494
  },
  "offshore": {
   "name": "洋上プラットフォーム",
   "inputs": {
    "hullBlock": 1500,
    "gasTurbine": 3,
    "powerEquip": 20,
    "steel": 3000
   },
   "outputs": {
    "offshore": 1
   },
   "opexPerUnit": 8420442.0,
   "energyShare": 0.12,
   "speed": 1.2
  },
  "aiDefense": {
   "name": "AI防衛システム",
   "inputs": {
    "guidance": 600,
    "weapon": 80,
    "rocket": 1,
    "powerEquip": 100
   },
   "outputs": {
    "aiDefense": 1
   },
   "opexPerUnit": 42966810.0,
   "energyShare": 0.12,
   "speed": 3.49
  }
 },
 "plants": {
  "hullBlockFactory": {
   "recipes": [
    "hullBlock"
   ],
   "throughput": 1.0
  },
  "engineTurbineFactory": {
   "recipes": [
    "gasTurbine",
    "marineEngine",
    "aeroEngine",
    "rocketEngine"
   ],
   "throughput": 0.4
  },
  "airframeFactory": {
   "recipes": [
    "airframe"
   ],
   "throughput": 0.3
  },
  "guidanceElectronicsFactory": {
   "recipes": [
    "guidance"
   ],
   "throughput": 1.0
  },
  "shipyard": {
   "recipes": [
    "ship"
   ],
   "throughput": 0.003
  },
  "powerEquipFactory": {
   "recipes": [
    "powerEquip"
   ],
   "throughput": 0.4
  },
  "aircraftFactory": {
   "recipes": [
    "aircraft"
   ],
   "throughput": 0.007
  },
  "rocketFactory": {
   "recipes": [
    "rocket"
   ],
   "throughput": 0.004
  },
  "munitionsFactory": {
   "recipes": [
    "weapon"
   ],
   "throughput": 2.0
  },
  "offshoreFactory": {
   "recipes": [
    "offshore"
   ],
   "throughput": 0.006
  },
  "aiDefenseFactory": {
   "recipes": [
    "aiDefense"
   ],
   "throughput": 0.001
  }
 },
 "buildings": {
  "hullBlockFactory": {
   "retired": false,
   "cost": 7000000,
   "fixedPerMonth": 28000,
   "tier": 3
  },
  "engineTurbineFactory": {
   "retired": false,
   "cost": 12000000,
   "fixedPerMonth": 48000,
   "tier": 3
  },
  "airframeFactory": {
   "retired": false,
   "cost": 15000000,
   "fixedPerMonth": 60000,
   "tier": 3
  },
  "guidanceElectronicsFactory": {
   "retired": false,
   "cost": 10000000,
   "fixedPerMonth": 40000,
   "tier": 3
  },
  "shipyard": {
   "retired": false,
   "cost": 30000000,
   "fixedPerMonth": 120000,
   "tier": 3
  },
  "powerEquipFactory": {
   "retired": false,
   "cost": 20000000,
   "fixedPerMonth": 80000,
   "tier": 3
  },
  "aircraftFactory": {
   "retired": false,
   "cost": 40000000,
   "fixedPerMonth": 160000,
   "tier": 3
  },
  "rocketFactory": {
   "retired": false,
   "cost": 40000000,
   "fixedPerMonth": 160000,
   "tier": 3
  },
  "munitionsFactory": {
   "retired": false,
   "cost": 12000000,
   "fixedPerMonth": 48000,
   "tier": 3
  },
  "offshoreFactory": {
   "retired": false,
   "cost": 80000000,
   "fixedPerMonth": 320000,
   "tier": 3
  },
  "aiDefenseFactory": {
   "retired": false,
   "cost": 120000000,
   "fixedPerMonth": 480000,
   "tier": 3
  }
 },
 "productOrder": [
  "hullBlock",
  "gasTurbine",
  "marineEngine",
  "aeroEngine",
  "rocketEngine",
  "airframe",
  "guidance",
  "carbonFiber"
 ],
 "segments": {
  "segments": {
   "oil": {
    "name": "石油本部",
    "icon": "🛢️",
    "group": "material"
   },
   "parts": {
    "name": "部品本部",
    "icon": "🔩",
    "group": "material"
   },
   "energy": {
    "name": "エナジー・海本部",
    "icon": "⚓",
    "group": "product"
   },
   "aero": {
    "name": "航空・防衛・宇宙本部",
    "icon": "🚀",
    "group": "product"
   }
  },
  "order": [
   "oil",
   "parts",
   "energy",
   "aero"
  ],
  "resources": {
   "crude": "oil",
   "gasoline": "oil",
   "diesel": "oil",
   "naphtha": "oil",
   "heavy": "oil",
   "naturalGas": "oil",
   "steel": "parts",
   "alloy": "parts",
   "hullBlock": "parts",
   "gasTurbine": "parts",
   "marineEngine": "parts",
   "aeroEngine": "parts",
   "rocketEngine": "parts",
   "airframe": "parts",
   "guidance": "parts",
   "aluminum": "parts",
   "carbonFiber": "parts",
   "ship": "energy",
   "powerEquip": "energy",
   "offshore": "energy",
   "copper": "energy",
   "aircraft": "aero",
   "rocket": "aero",
   "weapon": "aero",
   "aiDefense": "aero",
   "explosive": "aero",
   "semiconductor": "aero",
   "commGear": "aero"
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
   "hullBlockFactory": "parts",
   "engineTurbineFactory": "parts",
   "airframeFactory": "parts",
   "guidanceElectronicsFactory": "parts",
   "shipyard": "energy",
   "powerEquipFactory": "energy",
   "offshoreFactory": "energy",
   "aircraftFactory": "aero",
   "rocketFactory": "aero",
   "munitionsFactory": "aero",
   "aiDefenseFactory": "aero"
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
  "activeIngredientFactory",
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
  "semiconductorFactory",
  "pcFactory",
  "pharmaFactory",
  "fineChemPlant",
  "explosivesFactory",
  "colonyFactory",
  "cableFactory",
  "fiberFactory",
  "motorFactory",
  "commGearFactory",
  "satelliteFactory",
  "evFactory"
 ],
 "goal": {
  "projects": []
 }
};
