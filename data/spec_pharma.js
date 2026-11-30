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
   "basePrice": 8440.0,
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
   "basePrice": 7090.0,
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
   "marketDepth": 992,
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
   "marketDepth": 837,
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
  "plastic": {
   "tier": 3,
   "marketDepth": 20000
  },
  "glass": {
   "tier": 3,
   "marketDepth": 36000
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
   "opexPerUnit": 1109.7,
   "energyShare": 0.12,
   "speed": 0.645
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
   "opexPerUnit": 985.5,
   "energyShare": 0.12,
   "speed": 0.973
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
   "opexPerUnit": 820.3,
   "energyShare": 0.12,
   "speed": 0.902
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
   "opexPerUnit": 1981.1,
   "energyShare": 0.12,
   "speed": 5.807
  },
  "cellCulture": {
   "name": "抗体原液（培養）",
   "inputs": {
    "fineChem": 0.8
   },
   "outputs": {
    "cellCulture": 1
   },
   "opexPerUnit": 3726.4,
   "energyShare": 0.12,
   "speed": 5.876
  },
  "mAb": {
   "name": "抗体医薬の原薬",
   "inputs": {
    "cellCulture": 1.1
   },
   "outputs": {
    "mAb": 1
   },
   "opexPerUnit": 2115.1,
   "energyShare": 0.12,
   "speed": 3.966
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
   "opexPerUnit": 4990.6,
   "energyShare": 0.12,
   "speed": 6.61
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
   "opexPerUnit": 5327.2,
   "energyShare": 0.12,
   "speed": 2.503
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
   "cost": 9000000,
   "fixedPerMonth": 36000,
   "tier": 3
  },
  "genericDrugFactory": {
   "retired": false,
   "cost": 14000000,
   "fixedPerMonth": 56000,
   "tier": 3
  },
  "inhalerFactory": {
   "retired": false,
   "cost": 36000000,
   "fixedPerMonth": 144000,
   "tier": 3
  },
  "bioCultureFactory": {
   "retired": false,
   "cost": 42000000,
   "fixedPerMonth": 168000,
   "tier": 3
  },
  "bioPurifyFactory": {
   "retired": false,
   "cost": 48000000,
   "fixedPerMonth": 192000,
   "tier": 3
  },
  "sterileInjectableFactory": {
   "retired": false,
   "cost": 54000000,
   "fixedPerMonth": 216000,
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
 "research": {},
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
  "projects": [],
  "specGoal": true,
  "bb": {
   "items": [
    "tablet",
    "generic",
    "inhaler",
    "injectable",
    "biologic"
   ],
   "revenue": 300000000,
   "count": 3,
   "label": "ブロックバスター（年商3億ドル以上の薬）を累計3個"
  }
 },
 "events": [
  {
   "id": "drug_price_cut",
   "segment": "drug",
   "weight": 2,
   "title": "薬価の引き下げ",
   "text": "国が公定価格（薬価）を引き下げた。錠剤・ジェネリック・注射剤の売値が下がる。",
   "effects": {
    "tablet": 0.82,
    "generic": 0.8,
    "injectable": 0.88,
    "inhaler": 0.9
   },
   "months": 24
  },
  {
   "id": "drug_recall",
   "segment": "drug",
   "weight": 1,
   "title": "副作用による回収",
   "text": "ある薬に重い副作用が見つかり、製品の回収が広がった。剤形全体の信頼が落ち、売値が下がる。",
   "effects": {
    "tablet": 0.78,
    "inhaler": 0.8,
    "injectable": 0.8,
    "biologic": 0.85
   },
   "months": 14
  },
  {
   "id": "drug_rival",
   "segment": "drug",
   "weight": 2,
   "title": "競合薬の先行",
   "text": "競合が先に画期的な新薬を出した。バイオ医薬と注射剤の売値が落ちる。",
   "effects": {
    "biologic": 0.8,
    "injectable": 0.88
   },
   "months": 18
  },
  {
   "id": "drug_aging",
   "segment": "drug",
   "weight": 1,
   "title": "高齢化で需要が伸びる",
   "text": "高齢化で医薬品の需要が伸びている。",
   "effects": {
    "tablet": 1.1,
    "generic": 1.1,
    "injectable": 1.1,
    "biologic": 1.1
   },
   "months": 18
  }
 ],
 "pipeline": {
  "forms": {
   "tablet": {
    "name": "低分子（錠剤・カプセル）",
    "item": "tablet",
    "weight": 4,
    "size": [
     0.3,
     0.6
    ],
    "costMul": 1.0,
    "suffix": "錠"
   },
   "inhaler": {
    "name": "吸入剤",
    "item": "inhaler",
    "weight": 2,
    "size": [
     0.4,
     0.8
    ],
    "costMul": 1.3,
    "suffix": "吸入"
   },
   "injectable": {
    "name": "注射剤（低分子）",
    "item": "injectable",
    "weight": 2,
    "size": [
     0.5,
     1.0
    ],
    "costMul": 1.5,
    "suffix": "注"
   },
   "biologic": {
    "name": "バイオ医薬（抗体）",
    "item": "biologic",
    "weight": 1.5,
    "size": [
     0.8,
     1.6
    ],
    "costMul": 2.5,
    "suffix": "抗体"
   }
  },
  "stages": [
   {
    "id": "basic",
    "name": "基礎研究",
    "months": 12,
    "cost": 500000,
    "p": 0.8
   },
   {
    "id": "preclin",
    "name": "前臨床",
    "months": 12,
    "cost": 1000000,
    "p": 0.7
   },
   {
    "id": "ph1",
    "name": "臨床第1相",
    "months": 12,
    "cost": 2000000,
    "p": 0.7
   },
   {
    "id": "ph2",
    "name": "臨床第2相",
    "months": 18,
    "cost": 4000000,
    "p": 0.5
   },
   {
    "id": "ph3",
    "name": "臨床第3相",
    "months": 24,
    "cost": 8000000,
    "p": 0.6
   },
   {
    "id": "review",
    "name": "承認審査",
    "months": 12,
    "cost": 1000000,
    "p": 0.85
   }
  ],
  "maxParallel": 3,
  "maxCands": 4,
  "candEvery": 6,
  "patent": [
   8,
   15
  ],
  "afterPatent": 0.2
 }
};
