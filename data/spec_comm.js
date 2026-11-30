// comm 特化の overlay（tools/calibrate_spec.py が生成。手で書き換えない。調整は表を直して --write）。設計は docs/特化モード設計.md §2。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.comm.ready = true;
GAME_DATA.specs.comm.botPlan = [];
GAME_DATA.specs.comm.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "silicaglass": {
    "x": 1100,
    "color": "#3a8fb7",
    "name": "石英ガラス",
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
     "silicaGlass"
    ],
    "resources": [
     "silicaGlass",
     "silica"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "preformn": {
    "x": 550,
    "color": "#3a8fb7",
    "name": "プリフォーム",
    "icon": "🧪",
    "tier": 3,
    "needs": [
     "silicaglass"
    ],
    "buildings": [
     "preformFactory"
    ],
    "recipes": [
     "preform"
    ],
    "resources": [
     "preform"
    ],
    "tickets": 1
   },
   "fibern": {
    "x": 1650,
    "color": "#3a8fb7",
    "name": "光ファイバー",
    "icon": "💡",
    "tier": 3,
    "needs": [
     "preformn"
    ],
    "buildings": [
     "fiberFactory"
    ],
    "recipes": [
     "opticFiber"
    ],
    "resources": [
     "opticFiber"
    ],
    "tickets": 1
   },
   "cablen": {
    "x": 550,
    "color": "#3a8fb7",
    "name": "光ケーブル",
    "icon": "🔗",
    "tier": 4,
    "needs": [
     "fibern"
    ],
    "buildings": [
     "opticalCableFactory"
    ],
    "recipes": [
     "opticCable"
    ],
    "resources": [
     "opticCable",
     "plastic",
     "copper"
    ],
    "tickets": 1
   },
   "partsn": {
    "x": 1650,
    "color": "#3a8fb7",
    "name": "光部品",
    "icon": "🔦",
    "tier": 4,
    "needs": [
     "silicaglass",
     "fibern"
    ],
    "buildings": [
     "opticalPartsFactory"
    ],
    "recipes": [
     "opticParts"
    ],
    "resources": [
     "opticParts",
     "semiconductor"
    ],
    "tickets": 1
   },
   "bsn": {
    "x": 550,
    "color": "#3a8fb7",
    "name": "基地局",
    "icon": "📡",
    "tier": 5,
    "needs": [
     "cablen",
     "partsn"
    ],
    "buildings": [
     "baseStationFactory"
    ],
    "recipes": [
     "baseStation"
    ],
    "resources": [
     "baseStation"
    ],
    "tickets": 2
   },
   "opsn": {
    "x": 1650,
    "color": "#3a8fb7",
    "name": "通信網の運用",
    "icon": "🛰️",
    "tier": 5,
    "needs": [
     "bsn"
    ],
    "buildings": [
     "networkOpsCenter"
    ],
    "recipes": [
     "netService"
    ],
    "resources": [
     "netService"
    ],
    "tickets": 2
   }
  }
 },
 "resources": {
  "silicaGlass": {
   "name": "高純度石英ガラス",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 700,
   "volatility": 0.03,
   "marketDepth": 4250,
   "color": "#c0e0f0"
  },
  "preform": {
   "name": "プリフォーム",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 1940.0,
   "volatility": 0.03,
   "marketDepth": 2550,
   "color": "#a0d0e8"
  },
  "opticFiber": {
   "name": "光ファイバー",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 4890.0,
   "volatility": 0.03,
   "marketDepth": 2550,
   "color": "#5aa9c9",
   "cycle": {
    "period": 7,
    "amp": 0.2,
    "phase": 0.8
   }
  },
  "opticCable": {
   "name": "光ケーブル",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 12940.0,
   "volatility": 0.03,
   "marketDepth": 2550,
   "color": "#4a90b0",
   "cycle": {
    "period": 7,
    "amp": 0.25,
    "phase": 0.8
   }
  },
  "opticParts": {
   "name": "光部品",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 6500,
   "volatility": 0.045,
   "marketDepth": 1256,
   "color": "#7ab0e0",
   "cycle": {
    "period": 7,
    "amp": 0.25,
    "phase": 0.8
   }
  },
  "baseStation": {
   "name": "基地局",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 14000,
   "volatility": 0.04,
   "marketDepth": 1292,
   "color": "#6080c0",
   "depthByResearch": [
    {
     "research": "comm_4g",
     "mul": 0.4
    },
    {
     "research": "comm_5g",
     "mul": 0.8
    },
    {
     "research": "comm_6g",
     "mul": 1.0
    }
   ],
   "cycle": {
    "period": 7,
    "amp": 0.35,
    "phase": 0.0
   }
  },
  "netService": {
   "name": "通信網の運用",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 53760.0,
   "volatility": 0.03,
   "marketDepth": 1020,
   "color": "#8070d0",
   "depthByResearch": [
    {
     "research": "comm_4g",
     "mul": 0.5
    },
    {
     "research": "comm_5g",
     "mul": 0.8
    },
    {
     "research": "comm_6g",
     "mul": 1.0
    }
   ]
  },
  "semiconductor": {
   "tier": 3,
   "marketDepth": 10400
  },
  "silica": {
   "tier": 3,
   "marketDepth": 20000000
  },
  "copper": {
   "tier": 3,
   "marketDepth": 30000
  },
  "plastic": {
   "tier": 3,
   "marketDepth": 20000
  }
 },
 "recipes": {
  "silicaGlass": {
   "name": "高純度石英ガラス",
   "inputs": {
    "silica": 1.8
   },
   "outputs": {
    "silicaGlass": 1
   },
   "opexPerUnit": 436.3,
   "energyShare": 0.12,
   "speed": 0.674
  },
  "preform": {
   "name": "プリフォーム",
   "inputs": {
    "silicaGlass": 1.1
   },
   "outputs": {
    "preform": 1
   },
   "opexPerUnit": 216.9,
   "energyShare": 0.12,
   "speed": 1.952
  },
  "opticFiber": {
   "name": "光ファイバー",
   "inputs": {
    "preform": 1.0
   },
   "outputs": {
    "opticFiber": 1
   },
   "opexPerUnit": 568.8,
   "energyShare": 0.12,
   "speed": 0.879
  },
  "opticCable": {
   "name": "光ケーブル",
   "inputs": {
    "opticFiber": 1.0,
    "plastic": 0.3,
    "copper": 0.1
   },
   "outputs": {
    "opticCable": 1
   },
   "opexPerUnit": 1564.7,
   "energyShare": 0.12,
   "speed": 0.495
  },
  "opticParts": {
   "name": "光部品",
   "inputs": {
    "silicaGlass": 0.5,
    "semiconductor": 0.05
   },
   "outputs": {
    "opticParts": 1
   },
   "opexPerUnit": 3125.6,
   "energyShare": 0.12,
   "speed": 7.442
  },
  "baseStation": {
   "name": "基地局",
   "inputs": {
    "opticParts": 0.3,
    "semiconductor": 0.1,
    "copper": 0.3,
    "plastic": 0.2
   },
   "outputs": {
    "baseStation": 1
   },
   "opexPerUnit": 4863.5,
   "energyShare": 0.12,
   "speed": 12.76
  },
  "netService": {
   "name": "通信網の運用",
   "inputs": {
    "opticCable": 1.0,
    "baseStation": 0.6
   },
   "outputs": {
    "netService": 1
   },
   "opexPerUnit": 5148.2,
   "energyShare": 0.12,
   "speed": 8.65
  }
 },
 "plants": {
  "kiln": {
   "recipes": [
    "silicaGlass"
   ],
   "throughput": 8.0
  },
  "preformFactory": {
   "recipes": [
    "preform"
   ],
   "throughput": 4.0
  },
  "fiberFactory": {
   "recipes": [
    "opticFiber"
   ],
   "throughput": 6.0
  },
  "opticalCableFactory": {
   "recipes": [
    "opticCable"
   ],
   "throughput": 5.0
  },
  "opticalPartsFactory": {
   "recipes": [
    "opticParts"
   ],
   "throughput": 2.0
  },
  "baseStationFactory": {
   "recipes": [
    "baseStation"
   ],
   "throughput": 1.2
  },
  "networkOpsCenter": {
   "recipes": [
    "netService"
   ],
   "throughput": 0.8
  }
 },
 "buildings": {
  "kiln": {
   "retired": false,
   "cost": 2000000,
   "fixedPerMonth": 8000,
   "tier": 3
  },
  "preformFactory": {
   "retired": false,
   "cost": 7000000,
   "fixedPerMonth": 28000,
   "tier": 3
  },
  "fiberFactory": {
   "retired": false,
   "cost": 12000000,
   "fixedPerMonth": 48000,
   "tier": 3
  },
  "opticalCableFactory": {
   "retired": false,
   "cost": 15000000,
   "fixedPerMonth": 60000,
   "tier": 3
  },
  "opticalPartsFactory": {
   "retired": false,
   "cost": 42000000,
   "fixedPerMonth": 168000,
   "tier": 3
  },
  "baseStationFactory": {
   "retired": false,
   "cost": 80000000,
   "fixedPerMonth": 320000,
   "tier": 3
  },
  "networkOpsCenter": {
   "retired": false,
   "cost": 144000000,
   "fixedPerMonth": 576000,
   "tier": 3
  }
 },
 "productOrder": [
  "silicaGlass",
  "preform",
  "opticFiber",
  "opticCable",
  "opticParts",
  "baseStation",
  "netService"
 ],
 "research": {
  "comm_5g": {
   "name": "5G（第5世代）",
   "icon": "📶",
   "cost": 6000000,
   "months": 36,
   "desc": "基地局・通信網の新世代。通信事業者の発注が増え、基地局と通信サービスの需要が広がる。",
   "noLab": true
  },
  "comm_6g": {
   "name": "6G（第6世代）",
   "icon": "📡",
   "cost": 20000000,
   "months": 48,
   "requires": [
    "comm_5g"
   ],
   "desc": "さらに新しい世代。基地局と通信サービスの需要が全面に広がる。",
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
   "glass": {
    "name": "光素材本部",
    "icon": "💡",
    "group": "material"
   },
   "net": {
    "name": "通信本部",
    "icon": "📡",
    "group": "product"
   }
  },
  "order": [
   "oil",
   "glass",
   "net"
  ],
  "resources": {
   "crude": "oil",
   "gasoline": "oil",
   "diesel": "oil",
   "naphtha": "oil",
   "heavy": "oil",
   "naturalGas": "oil",
   "silica": "glass",
   "silicaGlass": "glass",
   "preform": "glass",
   "opticFiber": "glass",
   "opticParts": "glass",
   "opticCable": "net",
   "baseStation": "net",
   "netService": "net"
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
   "kiln": "glass",
   "preformFactory": "glass",
   "fiberFactory": "glass",
   "opticalPartsFactory": "glass",
   "opticalCableFactory": "net",
   "baseStationFactory": "net",
   "networkOpsCenter": "net"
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
  "hullBlockFactory",
  "engineTurbineFactory",
  "airframeFactory",
  "guidanceElectronicsFactory",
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
    "netService"
   ],
   "min": 0.6,
   "label": "通信網の運用収入が売上の6割以上"
  }
 }
};
