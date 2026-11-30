// auto 特化の overlay（tools/calibrate_spec.py が生成。手で書き換えない。調整は表を直して --write）。設計は docs/特化モード設計.md §2。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.auto.ready = true;
GAME_DATA.specs.auto.botPlan = [];
GAME_DATA.specs.auto.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "casting": {
    "x": 550,
    "color": "#7a4f9a",
    "name": "鋳造・鍛造",
    "icon": "🏭",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "castingForgingFactory",
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [
     "castParts"
    ],
    "resources": [
     "castParts"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "resin": {
    "x": 1650,
    "color": "#7a4f9a",
    "name": "樹脂成形",
    "icon": "🧩",
    "tier": 2,
    "needs": [
     "refinery"
    ],
    "buildings": [
     "resinMoldingFactory"
    ],
    "recipes": [
     "plasticParts"
    ],
    "resources": [
     "plasticParts",
     "plastic"
    ],
    "auto": true,
    "legacyTier": 3
   },
   "minv": {
    "x": 550,
    "color": "#7a4f9a",
    "name": "モーター・インバーター",
    "icon": "🔌",
    "tier": 3,
    "needs": [
     "casting"
    ],
    "buildings": [
     "motorInverterFactory"
    ],
    "recipes": [
     "motorInv"
    ],
    "resources": [
     "motorInv"
    ],
    "tickets": 1
   },
   "cell": {
    "x": 1650,
    "color": "#7a4f9a",
    "name": "バッテリーセル",
    "icon": "🔋",
    "tier": 3,
    "needs": [
     "resin"
    ],
    "buildings": [
     "batteryCellFactory"
    ],
    "recipes": [
     "cellBattery"
    ],
    "resources": [
     "cellBattery",
     "lithium"
    ],
    "tickets": 1
   },
   "body": {
    "x": 275,
    "color": "#7a4f9a",
    "name": "車体",
    "icon": "🚙",
    "tier": 4,
    "needs": [
     "casting",
     "resin"
    ],
    "buildings": [
     "bodyFactory"
    ],
    "recipes": [
     "bodyUnit"
    ],
    "resources": [
     "bodyUnit"
    ],
    "tickets": 1
   },
   "pt": {
    "x": 825,
    "color": "#7a4f9a",
    "name": "パワートレイン",
    "icon": "⚙️",
    "tier": 4,
    "needs": [
     "casting",
     "minv"
    ],
    "buildings": [
     "powertrainFactory"
    ],
    "recipes": [
     "powertrain"
    ],
    "resources": [
     "powertrain"
    ],
    "tickets": 1
   },
   "ept": {
    "x": 1375,
    "color": "#7a4f9a",
    "name": "電動パワートレイン",
    "icon": "⚡",
    "tier": 4,
    "needs": [
     "minv",
     "cell"
    ],
    "buildings": [
     "ePowertrainFactory"
    ],
    "recipes": [
     "ePowertrain"
    ],
    "resources": [
     "ePowertrain"
    ],
    "tickets": 2
   },
   "ecu": {
    "x": 1925,
    "color": "#7a4f9a",
    "name": "電装・センサー",
    "icon": "📟",
    "tier": 4,
    "needs": [
     "resin",
     "minv"
    ],
    "buildings": [
     "electronicsSensorFactory"
    ],
    "recipes": [
     "ecuSensor"
    ],
    "resources": [
     "ecuSensor",
     "semiconductor"
    ],
    "tickets": 1
   },
   "icecar": {
    "x": 550,
    "color": "#7a4f9a",
    "name": "自動車",
    "icon": "🚗",
    "tier": 5,
    "needs": [
     "body",
     "pt",
     "ecu"
    ],
    "buildings": [
     "carFactory",
     "inspectionCenter",
     "vehicleLogistics",
     "dealerNetwork"
    ],
    "recipes": [
     "car",
     "hev",
     "adHev"
    ],
    "resources": [
     "car",
     "hev",
     "adHev",
     "tire",
     "glass"
    ],
    "tickets": 2
   },
   "evcar": {
    "x": 1650,
    "color": "#7a4f9a",
    "name": "EV",
    "icon": "🔋",
    "tier": 5,
    "needs": [
     "body",
     "ept",
     "ecu"
    ],
    "buildings": [
     "evFactory"
    ],
    "recipes": [
     "ev",
     "adEv"
    ],
    "resources": [
     "ev",
     "adEv"
    ],
    "tickets": 2
   }
  }
 },
 "resources": {
  "castParts": {
   "name": "鋳造・鍛造部品",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 900,
   "volatility": 0.03,
   "marketDepth": 5100,
   "color": "#808890"
  },
  "plasticParts": {
   "name": "樹脂部品",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 1300,
   "volatility": 0.03,
   "marketDepth": 5100,
   "color": "#d890a8"
  },
  "motorInv": {
   "name": "モーター・インバーター",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 3800,
   "volatility": 0.04,
   "marketDepth": 2040,
   "color": "#c08040"
  },
  "cellBattery": {
   "name": "バッテリーセル",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 4500,
   "volatility": 0.05,
   "marketDepth": 1700,
   "color": "#d9b53c"
  },
  "bodyUnit": {
   "name": "車体",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 2600,
   "volatility": 0.03,
   "marketDepth": 2550,
   "color": "#90a0b0"
  },
  "powertrain": {
   "name": "パワートレイン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 3400,
   "volatility": 0.03,
   "marketDepth": 2040,
   "color": "#a08060"
  },
  "ePowertrain": {
   "name": "電動パワートレイン",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 10460.0,
   "volatility": 0.04,
   "marketDepth": 1360,
   "color": "#40a0a0"
  },
  "ecuSensor": {
   "name": "電装・センサー",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 4800,
   "volatility": 0.04,
   "marketDepth": 1700,
   "color": "#6080c0"
  },
  "hev": {
   "name": "HEV",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 28730.0,
   "volatility": 0.025,
   "marketDepth": 1530,
   "color": "#e07060"
  },
  "adHev": {
   "name": "自動運転HEV",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 84470.0,
   "volatility": 0.03,
   "marketDepth": 850,
   "color": "#c05080",
   "depthByResearch": [
    {
     "research": "auto_l1",
     "mul": 0.35
    },
    {
     "research": "auto_l2",
     "mul": 0.7
    },
    {
     "research": "auto_l3",
     "mul": 1.0
    }
   ]
  },
  "adEv": {
   "name": "自動運転EV",
   "unit": "t",
   "kind": "material",
   "tier": 3,
   "canBuy": true,
   "canSell": true,
   "shipVol": 1,
   "storage": "bulk",
   "basePrice": 119770.0,
   "volatility": 0.03,
   "marketDepth": 765,
   "color": "#40b0c0",
   "depthByResearch": [
    {
     "research": "auto_l2",
     "mul": 0.5
    },
    {
     "research": "auto_l3",
     "mul": 1.0
    }
   ]
  },
  "ev": {
   "tier": 3,
   "basePrice": 42740.0,
   "marketDepth": 1040
  },
  "semiconductor": {
   "tier": 3,
   "marketDepth": 10400
  },
  "plastic": {
   "tier": 3,
   "marketDepth": 20000
  },
  "lithium": {
   "tier": 3,
   "marketDepth": 2000
  },
  "glass": {
   "tier": 3,
   "marketDepth": 36000
  },
  "car": {
   "tier": 3,
   "basePrice": 20120.0,
   "marketDepth": 1680
  },
  "copper": {
   "tier": 3,
   "marketDepth": 30000
  },
  "aluminum": {
   "tier": 3,
   "marketDepth": 48000
  },
  "steel": {
   "tier": 3,
   "marketDepth": 160000
  },
  "tire": {
   "tier": 3,
   "marketDepth": 30000
  }
 },
 "recipes": {
  "castParts": {
   "name": "鋳造・鍛造部品",
   "inputs": {
    "steel": 0.8
   },
   "outputs": {
    "castParts": 1
   },
   "opexPerUnit": 457.2,
   "energyShare": 0.12,
   "speed": 0.285
  },
  "plasticParts": {
   "name": "樹脂部品",
   "inputs": {
    "plastic": 0.7
   },
   "outputs": {
    "plasticParts": 1
   },
   "opexPerUnit": 238.1,
   "energyShare": 0.12,
   "speed": 0.28
  },
  "motorInv": {
   "name": "モーター・インバーター",
   "inputs": {
    "copper": 0.3,
    "steel": 0.5,
    "semiconductor": 0.02
   },
   "outputs": {
    "motorInv": 1
   },
   "opexPerUnit": 2051.7,
   "energyShare": 0.12,
   "speed": 0.482
  },
  "cellBattery": {
   "name": "バッテリーセル",
   "inputs": {
    "lithium": 0.3,
    "aluminum": 0.2,
    "copper": 0.15
   },
   "outputs": {
    "cellBattery": 1
   },
   "opexPerUnit": 1076.0,
   "energyShare": 0.12,
   "speed": 1.593
  },
  "bodyUnit": {
   "name": "車体",
   "inputs": {
    "steel": 1.0,
    "aluminum": 0.1
   },
   "outputs": {
    "bodyUnit": 1
   },
   "opexPerUnit": 1447.0,
   "energyShare": 0.12,
   "speed": 1.973
  },
  "powertrain": {
   "name": "パワートレイン",
   "inputs": {
    "castParts": 0.6,
    "motorInv": 0.1
   },
   "outputs": {
    "powertrain": 1
   },
   "opexPerUnit": 947.4,
   "energyShare": 0.12,
   "speed": 1.763
  },
  "ePowertrain": {
   "name": "電動パワートレイン",
   "inputs": {
    "motorInv": 0.5,
    "cellBattery": 0.5
   },
   "outputs": {
    "ePowertrain": 1
   },
   "opexPerUnit": 1204.1,
   "energyShare": 0.12,
   "speed": 2.125
  },
  "ecuSensor": {
   "name": "電装・センサー",
   "inputs": {
    "semiconductor": 0.05,
    "copper": 0.1,
    "plasticParts": 0.2
   },
   "outputs": {
    "ecuSensor": 1
   },
   "opexPerUnit": 2371.2,
   "energyShare": 0.12,
   "speed": 2.237
  },
  "car": {
   "name": "内燃車",
   "inputs": {
    "bodyUnit": 1.0,
    "powertrain": 1.0,
    "ecuSensor": 0.4,
    "tire": 0.1,
    "glass": 0.05
   },
   "outputs": {
    "car": 1
   },
   "opexPerUnit": 2329.7,
   "energyShare": 0.12,
   "speed": 1.209
  },
  "hev": {
   "name": "HEV",
   "inputs": {
    "bodyUnit": 1.0,
    "powertrain": 0.8,
    "ePowertrain": 0.3,
    "ecuSensor": 0.6,
    "tire": 0.1,
    "glass": 0.05
   },
   "outputs": {
    "hev": 1
   },
   "opexPerUnit": 3387.5,
   "energyShare": 0.12,
   "speed": 0.843
  },
  "adHev": {
   "name": "自動運転HEV",
   "inputs": {
    "hev": 1.0,
    "ecuSensor": 1.0
   },
   "outputs": {
    "adHev": 1
   },
   "opexPerUnit": 10187.6,
   "energyShare": 0.12,
   "speed": 0.286,
   "research": "auto_l1"
  },
  "ev": {
   "name": "EV",
   "inputs": {
    "bodyUnit": 1.0,
    "ePowertrain": 1.0,
    "ecuSensor": 0.8,
    "tire": 0.1,
    "glass": 0.05
   },
   "outputs": {
    "ev": 1
   },
   "opexPerUnit": 4918.5,
   "energyShare": 0.12,
   "speed": 1.196
  },
  "adEv": {
   "name": "自動運転EV",
   "inputs": {
    "ev": 1.0,
    "ecuSensor": 1.0
   },
   "outputs": {
    "adEv": 1
   },
   "opexPerUnit": 14397.0,
   "energyShare": 0.12,
   "speed": 0.423,
   "research": "auto_l2"
  }
 },
 "plants": {
  "castingForgingFactory": {
   "recipes": [
    "castParts"
   ],
   "throughput": 12.0
  },
  "resinMoldingFactory": {
   "recipes": [
    "plasticParts"
   ],
   "throughput": 10.0
  },
  "motorInverterFactory": {
   "recipes": [
    "motorInv"
   ],
   "throughput": 3.0
  },
  "batteryCellFactory": {
   "recipes": [
    "cellBattery"
   ],
   "throughput": 3.0
  },
  "bodyFactory": {
   "recipes": [
    "bodyUnit"
   ],
   "throughput": 2.5
  },
  "powertrainFactory": {
   "recipes": [
    "powertrain"
   ],
   "throughput": 2.5
  },
  "ePowertrainFactory": {
   "recipes": [
    "ePowertrain"
   ],
   "throughput": 1.5
  },
  "electronicsSensorFactory": {
   "recipes": [
    "ecuSensor"
   ],
   "throughput": 2.0
  },
  "carFactory": {
   "recipes": [
    "car",
    "hev",
    "adHev"
   ],
   "throughput": 3.0
  },
  "evFactory": {
   "recipes": [
    "ev",
    "adEv"
   ],
   "throughput": 2.0
  }
 },
 "buildings": {
  "castingForgingFactory": {
   "retired": false,
   "cost": 2200000,
   "fixedPerMonth": 8800,
   "tier": 3
  },
  "resinMoldingFactory": {
   "retired": false,
   "cost": 2600000,
   "fixedPerMonth": 10400,
   "tier": 3
  },
  "motorInverterFactory": {
   "retired": false,
   "cost": 3500000,
   "fixedPerMonth": 14000,
   "tier": 3
  },
  "batteryCellFactory": {
   "retired": false,
   "cost": 13500000,
   "fixedPerMonth": 54000,
   "tier": 3
  },
  "bodyFactory": {
   "retired": false,
   "cost": 8100000,
   "fixedPerMonth": 32400,
   "tier": 3
  },
  "powertrainFactory": {
   "retired": false,
   "cost": 9450000,
   "fixedPerMonth": 37800,
   "tier": 3
  },
  "ePowertrainFactory": {
   "retired": false,
   "cost": 21000000,
   "fixedPerMonth": 84000,
   "tier": 3
  },
  "electronicsSensorFactory": {
   "retired": false,
   "cost": 13500000,
   "fixedPerMonth": 54000,
   "tier": 3
  },
  "carFactory": {
   "retired": false,
   "cost": 40000000,
   "fixedPerMonth": 160000,
   "tier": 3
  },
  "evFactory": {
   "retired": false,
   "cost": 56000000,
   "fixedPerMonth": 224000,
   "tier": 3
  }
 },
 "productOrder": [
  "castParts",
  "plasticParts",
  "motorInv",
  "cellBattery",
  "bodyUnit",
  "powertrain",
  "ePowertrain",
  "ecuSensor",
  "hev",
  "adHev",
  "adEv"
 ],
 "research": {
  "auto_l1": {
   "name": "運転支援（レベル2）",
   "icon": "🧭",
   "cost": 3000000,
   "months": 24,
   "desc": "自動運転HEVが作れる。まだ需要は小さい（市場の約3割）。",
   "noLab": true
  },
  "auto_l2": {
   "name": "条件付き自動運転（レベル3）",
   "icon": "🛰️",
   "cost": 8000000,
   "months": 36,
   "requires": [
    "auto_l1"
   ],
   "desc": "自動運転EVが作れる。自動運転の需要が広がる（HEVは約7割、EVは約5割）。",
   "noLab": true
  },
  "auto_l3": {
   "name": "完全自動運転（レベル4）",
   "icon": "🤖",
   "cost": 20000000,
   "months": 48,
   "requires": [
    "auto_l2"
   ],
   "desc": "自動運転の需要が全面に広がる（市場の全部）。",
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
   "parts": {
    "name": "部品の素本部",
    "icon": "🏭",
    "group": "material"
   },
   "mod": {
    "name": "部品本部",
    "icon": "⚙️",
    "group": "material"
   },
   "veh": {
    "name": "完成車本部",
    "icon": "🚗",
    "group": "product"
   }
  },
  "order": [
   "oil",
   "parts",
   "mod",
   "veh"
  ],
  "resources": {
   "crude": "oil",
   "gasoline": "oil",
   "diesel": "oil",
   "naphtha": "oil",
   "heavy": "oil",
   "naturalGas": "oil",
   "castParts": "parts",
   "plasticParts": "parts",
   "motorInv": "parts",
   "cellBattery": "parts",
   "bodyUnit": "mod",
   "powertrain": "mod",
   "ePowertrain": "mod",
   "ecuSensor": "mod",
   "car": "veh",
   "hev": "veh",
   "adHev": "veh",
   "ev": "veh",
   "adEv": "veh"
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
   "castingForgingFactory": "parts",
   "resinMoldingFactory": "parts",
   "motorInverterFactory": "parts",
   "batteryCellFactory": "parts",
   "bodyFactory": "mod",
   "powertrainFactory": "mod",
   "ePowertrainFactory": "mod",
   "electronicsSensorFactory": "mod",
   "carFactory": "veh",
   "evFactory": "veh",
   "inspectionCenter": "veh",
   "vehicleLogistics": "veh",
   "dealerNetwork": "veh"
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
  "harnessFactory",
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
  "satelliteFactory"
 ],
 "goal": {
  "projects": [],
  "specGoal": true,
  "units": {
   "num": [
    "adHev",
    "adEv"
   ],
   "den": [
    "car",
    "hev",
    "adHev",
    "ev",
    "adEv"
   ],
   "min": 0.7,
   "label": "自動運転車が販売台数の7割以上"
  }
 }
};
