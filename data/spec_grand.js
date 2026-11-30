// 大統合モードの overlay（tools/make_grand_spec.py が data/spec_*.js と data/tree_grand.js から作る。手で書き換えない）。設計は docs/特化モード設計.md §13。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs.grand.ready = true;
GAME_DATA.specs.grand.botPlan = [{"type": "warehouse_bulk"}, {"type": "ethylenePlant", "recipe": "ethylene"}, {"type": "ethylenePlant", "recipe": "propylene"}, {"type": "aromaticsPlant", "recipe": "benzene"}, {"type": "c1Plant", "recipe": "ammonia"}, {"type": "chemPlant", "recipe": "plastic"}, {"type": "chemPlant", "recipe": "glycol"}, {"type": "chemPlant", "recipe": "styrene"}, {"type": "chemPlant", "recipe": "rubber"}, {"type": "warehouse_goods"}, {"type": "chemPlant", "recipe": "surfactant"}, {"type": "detergentFactory"}, {"type": "fineChemPlant", "recipe": "fineChem"}, {"type": "tireFactory"}, {"type": "chemPlant", "recipe": "acrylonitrile"}, {"type": "chemPlant", "recipe": "fiber"}, {"type": "garmentFactory"}, {"type": "fineChemPlant", "recipe": "hpChem"}, {"type": "fluorineGasFactory", "recipe": "etchGas"}, {"type": "activeIngredientFactory", "recipe": "api"}, {"type": "carbonFiberFactory"}, {"type": "batteryMaterialsFactory", "recipe": "cathode"}];
GAME_DATA.specs.grand.xs = { refinery: 1693 };
GAME_DATA.specs.grand.overlay = {
 "tree": {
  "keep": [
   "refinery"
  ],
  "nodes": {
   "alumina": {
    "name": "アルミナ",
    "icon": "⚪",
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
    "legacyTier": 3,
    "x": 889,
    "color": "#3d5a80",
    "tier": 2,
    "needs": [
     "mine"
    ]
   },
   "aromatics": {
    "name": "芳香族",
    "icon": "⚗️",
    "legacyTier": 3,
    "auto": true,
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
    ],
    "x": 1699,
    "color": "#6a4c93",
    "tier": 2,
    "needs": [
     "refinery"
    ]
   },
   "c1": {
    "name": "C1",
    "icon": "🧪",
    "legacyTier": 3,
    "auto": true,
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
    ],
    "x": 2059,
    "color": "#6a4c93",
    "tier": 2,
    "needs": [
     "refinery"
    ]
   },
   "copper": {
    "name": "銅",
    "icon": "🔶",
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
    "legacyTier": 3,
    "x": 1101,
    "color": "#3d5a80",
    "tier": 2,
    "needs": [
     "mine"
    ]
   },
   "ethylene": {
    "name": "エチレン",
    "icon": "🛢️",
    "legacyTier": 3,
    "auto": true,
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
    ],
    "x": 1519,
    "color": "#6a4c93",
    "tier": 2,
    "needs": [
     "refinery"
    ]
   },
   "silicaglass": {
    "name": "石英ガラス",
    "icon": "🧱",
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
    "legacyTier": 3,
    "x": 709,
    "color": "#3a8fb7",
    "tier": 2,
    "needs": [
     "kiln"
    ]
   },
   "silicon": {
    "name": "シリコン",
    "icon": "🧱",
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
    "legacyTier": 3,
    "x": 494,
    "color": "#222222",
    "tier": 2,
    "needs": [
     "kiln"
    ]
   },
   "steel": {
    "name": "一貫製鉄",
    "icon": "🔩",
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
    "legacyTier": 3,
    "x": 1879,
    "color": "#3d5a80",
    "tier": 2,
    "needs": [
     "mine"
    ]
   },
   "casting": {
    "name": "鋳造・鍛造",
    "icon": "🏭",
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
    "legacyTier": 3,
    "x": 1746,
    "color": "#2a9d8f",
    "tier": 3,
    "needs": [
     "mine",
     "steel"
    ]
   },
   "deriv": {
    "name": "誘導品",
    "icon": "🧬",
    "tickets": 1,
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
    },
    "x": 1565,
    "color": "#6a4c93",
    "tier": 3,
    "needs": [
     "ethylene",
     "aromatics"
    ]
   },
   "eaf": {
    "name": "電炉製鉄",
    "icon": "♻️",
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
    "tickets": 1,
    "x": 1976,
    "color": "#3d5a80",
    "tier": 3,
    "needs": [
     "steel"
    ]
   },
   "fine": {
    "name": "精密化学",
    "icon": "🧪",
    "tickets": 1,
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
    },
    "x": 1100,
    "color": "#6a4c93",
    "tier": 3,
    "needs": [
     "aromatics",
     "ethylene"
    ]
   },
   "hps": {
    "name": "高純度シリコン",
    "icon": "💠",
    "buildings": [
     "polysiliconFactory"
    ],
    "recipes": [
     "hpSilicon"
    ],
    "resources": [
     "hpSilicon"
    ],
    "tickets": 1,
    "x": 490,
    "color": "#222222",
    "tier": 3,
    "needs": [
     "silicon"
    ]
   },
   "hull": {
    "name": "船体ブロック",
    "icon": "🚢",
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
    "legacyTier": 3,
    "x": 2186,
    "color": "#e07a1f",
    "tier": 3,
    "needs": [
     "mine",
     "steel"
    ]
   },
   "preformn": {
    "name": "プリフォーム",
    "icon": "🧪",
    "buildings": [
     "preformFactory"
    ],
    "recipes": [
     "preform"
    ],
    "resources": [
     "preform"
    ],
    "tickets": 1,
    "x": 920,
    "color": "#3a8fb7",
    "tier": 3,
    "needs": [
     "silicaglass"
    ]
   },
   "smelt": {
    "name": "アルミ製錬",
    "icon": "🥫",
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
    "tickets": 1,
    "x": 740,
    "color": "#3d5a80",
    "tier": 3,
    "needs": [
     "alumina"
    ]
   },
   "api": {
    "name": "原薬",
    "icon": "🧪",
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
    "legacyTier": 3,
    "x": 1023,
    "color": "#d6336c",
    "tier": 4,
    "needs": [
     "refinery",
     "fine"
    ]
   },
   "clothing": {
    "name": "衣料",
    "icon": "👕",
    "tickets": 1,
    "buildings": [
     "garmentFactory"
    ],
    "recipes": [
     "clothing"
    ],
    "resources": [
     "clothing"
    ],
    "x": 1833,
    "color": "#6a4c93",
    "tier": 4,
    "needs": [
     "deriv"
    ]
   },
   "detergent": {
    "name": "洗剤・化粧品",
    "icon": "🧴",
    "tickets": 1,
    "buildings": [
     "detergentFactory"
    ],
    "recipes": [
     "detergent"
    ],
    "resources": [
     "detergent"
    ],
    "x": 2013,
    "color": "#6a4c93",
    "tier": 4,
    "needs": [
     "deriv"
    ]
   },
   "explo": {
    "name": "火薬",
    "icon": "💥",
    "tickets": 1,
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
    },
    "x": 2583,
    "color": "#6a4c93",
    "tier": 4,
    "needs": [
     "aromatics",
     "c1"
    ]
   },
   "fibern": {
    "name": "光ファイバー",
    "icon": "💡",
    "buildings": [
     "fiberFactory"
    ],
    "recipes": [
     "opticFiber"
    ],
    "resources": [
     "opticFiber"
    ],
    "tickets": 1,
    "x": 813,
    "color": "#3a8fb7",
    "tier": 4,
    "needs": [
     "preformn"
    ]
   },
   "fluorine": {
    "name": "フッ素・特殊ガス",
    "icon": "🫧",
    "tickets": 2,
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
    "research": "chem_ultra1",
    "x": 423,
    "color": "#6a4c93",
    "tier": 4,
    "needs": [
     "fine"
    ]
   },
   "hydrogen": {
    "name": "水素還元製鉄",
    "icon": "💧",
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
    "research": "metal_h2a",
    "x": 2403,
    "color": "#3d5a80",
    "tier": 4,
    "needs": [
     "eaf"
    ]
   },
   "recycle": {
    "name": "リサイクル",
    "icon": "♻️",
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
    "tickets": 2,
    "x": 243,
    "color": "#3d5a80",
    "tier": 4,
    "needs": [
     "eaf",
     "smelt"
    ]
   },
   "resin": {
    "name": "樹脂成形",
    "icon": "🧩",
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
    "legacyTier": 3,
    "x": 1623,
    "color": "#2a9d8f",
    "tier": 4,
    "needs": [
     "refinery",
     "deriv"
    ]
   },
   "special": {
    "name": "特殊鋼",
    "icon": "⚙️",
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
    "tickets": 2,
    "x": 2193,
    "color": "#3d5a80",
    "tier": 4,
    "needs": [
     "steel",
     "eaf"
    ]
   },
   "tire": {
    "name": "タイヤ",
    "icon": "🛞",
    "tickets": 1,
    "buildings": [
     "tireFactory"
    ],
    "recipes": [
     "tire"
    ],
    "resources": [
     "tire"
    ],
    "x": 1443,
    "color": "#6a4c93",
    "tier": 4,
    "needs": [
     "deriv"
    ]
   },
   "waf": {
    "name": "ウエハ",
    "icon": "💿",
    "buildings": [
     "waferFactory"
    ],
    "recipes": [
     "wafer"
    ],
    "resources": [
     "wafer"
    ],
    "tickets": 1,
    "x": 603,
    "color": "#222222",
    "tier": 4,
    "needs": [
     "hps"
    ]
   },
   "wire": {
    "name": "電線",
    "icon": "🔗",
    "buildings": [
     "cableFactory"
    ],
    "recipes": [
     "cable"
    ],
    "resources": [
     "cable"
    ],
    "tickets": 1,
    "x": 1233,
    "color": "#3d5a80",
    "tier": 4,
    "needs": [
     "copper",
     "smelt"
    ]
   },
   "active": {
    "name": "原薬・農薬",
    "icon": "🌾",
    "tickets": 2,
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
    ],
    "x": 1309,
    "color": "#6a4c93",
    "tier": 5,
    "needs": [
     "fine",
     "deriv"
    ]
   },
   "bmat": {
    "name": "電池材料",
    "icon": "🔋",
    "tickets": 2,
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
    "research": "chem_batt1",
    "x": 529,
    "color": "#6a4c93",
    "tier": 5,
    "needs": [
     "fine",
     "fluorine"
    ]
   },
   "body": {
    "name": "車体",
    "icon": "🚙",
    "buildings": [
     "bodyFactory"
    ],
    "recipes": [
     "bodyUnit"
    ],
    "resources": [
     "bodyUnit"
    ],
    "tickets": 1,
    "x": 1729,
    "color": "#2a9d8f",
    "tier": 5,
    "needs": [
     "casting",
     "resin"
    ]
   },
   "cablen": {
    "name": "光ケーブル",
    "icon": "🔗",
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
    "tickets": 1,
    "x": 919,
    "color": "#3a8fb7",
    "tier": 5,
    "needs": [
     "fibern",
     "deriv",
     "copper"
    ]
   },
   "cfiber": {
    "name": "炭素繊維",
    "icon": "🧶",
    "tickets": 2,
    "buildings": [
     "carbonFiberFactory"
    ],
    "recipes": [
     "carbonFiber"
    ],
    "resources": [
     "carbonFiber"
    ],
    "research": "chem_cf",
    "x": 2119,
    "color": "#6a4c93",
    "tier": 5,
    "needs": [
     "deriv"
    ]
   },
   "cult": {
    "name": "バイオ培養",
    "icon": "🧫",
    "buildings": [
     "bioCultureFactory"
    ],
    "recipes": [
     "cellCulture"
    ],
    "resources": [
     "cellCulture"
    ],
    "tickets": 1,
    "x": 169,
    "color": "#d6336c",
    "tier": 5,
    "needs": [
     "api"
    ]
   },
   "eng": {
    "name": "エンジン・タービン",
    "icon": "🌀",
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
    "tickets": 1,
    "x": 2329,
    "color": "#e07a1f",
    "tier": 5,
    "needs": [
     "hull",
     "special"
    ]
   },
   "f1": {
    "name": "第1世代ファブ",
    "icon": "💾",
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
    "tickets": 1,
    "x": 709,
    "color": "#222222",
    "tier": 5,
    "needs": [
     "waf",
     "fine"
    ]
   },
   "gen": {
    "name": "ジェネリック",
    "icon": "🏷️",
    "buildings": [
     "genericDrugFactory"
    ],
    "recipes": [
     "generic"
    ],
    "resources": [
     "generic"
    ],
    "tickets": 1,
    "x": 1129,
    "color": "#d6336c",
    "tier": 5,
    "needs": [
     "api"
    ]
   },
   "minv": {
    "name": "モーター・インバーター",
    "icon": "🔌",
    "buildings": [
     "motorInverterFactory"
    ],
    "recipes": [
     "motorInv"
    ],
    "resources": [
     "motorInv"
    ],
    "tickets": 1,
    "x": 1519,
    "color": "#2a9d8f",
    "tier": 5,
    "needs": [
     "casting",
     "wire"
    ]
   },
   "rare": {
    "name": "レアメタル・リチウム",
    "icon": "💎",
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
    "research": "metal_rare",
    "x": 1939,
    "color": "#3d5a80",
    "tier": 5,
    "needs": [
     "special",
     "copper"
    ]
   },
   "solid": {
    "name": "固形製剤",
    "icon": "💊",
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
    "tickets": 1,
    "x": 349,
    "color": "#d6336c",
    "tier": 5,
    "needs": [
     "api",
     "deriv"
    ]
   },
   "airf": {
    "name": "機体構造",
    "icon": "✈️",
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
    "tickets": 1,
    "x": 2077,
    "color": "#e07a1f",
    "tier": 6,
    "needs": [
     "hull",
     "smelt",
     "cfiber"
    ]
   },
   "back": {
    "name": "後工程",
    "icon": "📦",
    "buildings": [
     "backendFactory"
    ],
    "recipes": [
     "chip"
    ],
    "resources": [
     "chip"
    ],
    "tickets": 1,
    "x": 963,
    "color": "#222222",
    "tier": 6,
    "needs": [
     "f1"
    ]
   },
   "cell": {
    "name": "バッテリーセル",
    "icon": "🔋",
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
    "tickets": 1,
    "x": 1593,
    "color": "#2a9d8f",
    "tier": 6,
    "needs": [
     "resin",
     "bmat",
     "rare"
    ]
   },
   "ecu": {
    "name": "電装・センサー",
    "icon": "📟",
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
    "tickets": 1,
    "x": 1143,
    "color": "#2a9d8f",
    "tier": 6,
    "needs": [
     "resin",
     "minv",
     "f1"
    ]
   },
   "f2": {
    "name": "第2世代ファブ",
    "icon": "🖥️",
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
    "research": "semi_g3c",
    "x": 573,
    "color": "#222222",
    "tier": 6,
    "needs": [
     "f1"
    ]
   },
   "guid": {
    "name": "誘導電子",
    "icon": "🎯",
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
    "tickets": 1,
    "x": 2287,
    "color": "#e07a1f",
    "tier": 6,
    "needs": [
     "hull",
     "f1"
    ]
   },
   "inh": {
    "name": "吸入剤",
    "icon": "🌬️",
    "buildings": [
     "inhalerFactory"
    ],
    "recipes": [
     "inhaler"
    ],
    "resources": [
     "inhaler"
    ],
    "tickets": 1,
    "x": 150,
    "color": "#d6336c",
    "tier": 6,
    "needs": [
     "solid"
    ]
   },
   "partsn": {
    "name": "光部品",
    "icon": "🔦",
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
    "tickets": 1,
    "x": 753,
    "color": "#3a8fb7",
    "tier": 6,
    "needs": [
     "silicaglass",
     "fibern",
     "f1"
    ]
   },
   "pt": {
    "name": "パワートレイン",
    "icon": "⚙️",
    "buildings": [
     "powertrainFactory"
    ],
    "recipes": [
     "powertrain"
    ],
    "resources": [
     "powertrain"
    ],
    "tickets": 1,
    "x": 1323,
    "color": "#2a9d8f",
    "tier": 6,
    "needs": [
     "casting",
     "minv"
    ]
   },
   "pur": {
    "name": "バイオ精製",
    "icon": "⚗️",
    "buildings": [
     "bioPurifyFactory"
    ],
    "recipes": [
     "mAb"
    ],
    "resources": [
     "mAb"
    ],
    "tickets": 1,
    "x": 330,
    "color": "#d6336c",
    "tier": 6,
    "needs": [
     "cult"
    ]
   },
   "pwr": {
    "name": "発電・送電設備",
    "icon": "🌬️",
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
    "tickets": 1,
    "x": 1897,
    "color": "#e07a1f",
    "tier": 6,
    "needs": [
     "eng",
     "wire"
    ]
   },
   "shipn": {
    "name": "造船",
    "icon": "⚓",
    "buildings": [
     "shipyard"
    ],
    "recipes": [
     "ship"
    ],
    "resources": [
     "ship"
    ],
    "tickets": 1,
    "research": "cert_ship",
    "x": 2497,
    "color": "#e07a1f",
    "tier": 6,
    "needs": [
     "eng"
    ]
   },
   "air": {
    "name": "航空機",
    "icon": "🛩️",
    "buildings": [
     "aircraftFactory"
    ],
    "recipes": [
     "aircraft"
    ],
    "resources": [
     "aircraft"
    ],
    "tickets": 2,
    "research": "cert_air",
    "x": 2208,
    "color": "#e07a1f",
    "tier": 7,
    "needs": [
     "eng",
     "airf",
     "guid"
    ]
   },
   "bsn": {
    "name": "基地局",
    "icon": "📡",
    "buildings": [
     "baseStationFactory"
    ],
    "recipes": [
     "baseStation"
    ],
    "resources": [
     "baseStation"
    ],
    "tickets": 2,
    "x": 652,
    "color": "#3a8fb7",
    "tier": 7,
    "needs": [
     "cablen",
     "partsn"
    ]
   },
   "ept": {
    "name": "電動パワートレイン",
    "icon": "⚡",
    "buildings": [
     "ePowertrainFactory"
    ],
    "recipes": [
     "ePowertrain"
    ],
    "resources": [
     "ePowertrain"
    ],
    "tickets": 2,
    "x": 1514,
    "color": "#2a9d8f",
    "tier": 7,
    "needs": [
     "minv",
     "cell"
    ]
   },
   "f3": {
    "name": "第3世代ファブ",
    "icon": "🧠",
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
    "research": "semi_g5c",
    "x": 832,
    "color": "#222222",
    "tier": 7,
    "needs": [
     "f2",
     "back"
    ]
   },
   "icecar": {
    "name": "自動車",
    "icon": "🚗",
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
    "tickets": 2,
    "x": 1274,
    "color": "#2a9d8f",
    "tier": 7,
    "needs": [
     "body",
     "pt",
     "ecu",
     "tire",
     "smelt"
    ]
   },
   "off": {
    "name": "洋上プラットフォーム",
    "icon": "🛢️",
    "buildings": [
     "offshoreFactory"
    ],
    "recipes": [
     "offshore"
    ],
    "resources": [
     "offshore"
    ],
    "tickets": 3,
    "x": 2568,
    "color": "#e07a1f",
    "tier": 7,
    "needs": [
     "shipn",
     "pwr"
    ]
   },
   "rock": {
    "name": "ロケット",
    "icon": "🚀",
    "buildings": [
     "rocketFactory"
    ],
    "recipes": [
     "rocket"
    ],
    "resources": [
     "rocket"
    ],
    "tickets": 2,
    "research": "cert_rock",
    "x": 2028,
    "color": "#e07a1f",
    "tier": 7,
    "needs": [
     "eng",
     "airf",
     "guid"
    ]
   },
   "ster": {
    "name": "無菌注射剤",
    "icon": "💉",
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
    "tickets": 2,
    "x": 284,
    "color": "#d6336c",
    "tier": 7,
    "needs": [
     "solid",
     "pur"
    ]
   },
   "wpn": {
    "name": "兵器",
    "icon": "🎖️",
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
    "tickets": 1,
    "research": "cert_def",
    "x": 2388,
    "color": "#e07a1f",
    "tier": 7,
    "needs": [
     "guid",
     "explo"
    ]
   },
   "aid": {
    "name": "AI防衛システム",
    "icon": "🛡️",
    "buildings": [
     "aiDefenseFactory"
    ],
    "recipes": [
     "aiDefense"
    ],
    "resources": [
     "aiDefense"
    ],
    "tickets": 3,
    "x": 2021,
    "color": "#e07a1f",
    "tier": 8,
    "needs": [
     "guid",
     "wpn",
     "rock",
     "pwr"
    ]
   },
   "evcar": {
    "name": "EV",
    "icon": "🔋",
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
    "tickets": 2,
    "x": 1387,
    "color": "#2a9d8f",
    "tier": 8,
    "needs": [
     "body",
     "ept",
     "ecu",
     "tire",
     "smelt"
    ]
   },
   "opsn": {
    "name": "通信網の運用",
    "icon": "🛰️",
    "buildings": [
     "networkOpsCenter"
    ],
    "recipes": [
     "netService"
    ],
    "resources": [
     "netService"
    ],
    "tickets": 2,
    "x": 645,
    "color": "#3a8fb7",
    "tier": 8,
    "needs": [
     "bsn"
    ]
   },
   "sc": {
    "name": "スーパーコンピュータ",
    "icon": "🖧",
    "buildings": [
     "supercomputerCenter"
    ],
    "recipes": [
     "supercomp"
    ],
    "resources": [
     "supercomp"
    ],
    "tickets": 3,
    "x": 825,
    "color": "#222222",
    "tier": 8,
    "needs": [
     "f3"
    ]
   },
   "kiln": {
    "x": 595,
    "color": "#c08a2e",
    "name": "窯業",
    "icon": "🧱",
    "tier": 1,
    "needs": [],
    "auto": true,
    "legacyTier": 3,
    "buildings": [
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [],
    "resources": [
     "silica"
    ]
   },
   "mine": {
    "x": 1095,
    "color": "#7a6a58",
    "name": "鉱山・鉱区",
    "icon": "⛏️",
    "tier": 1,
    "needs": [],
    "auto": true,
    "legacyTier": 3,
    "buildings": [
     "warehouse_bulk",
     "warehouse_goods",
     "powerPlant"
    ],
    "recipes": [],
    "resources": [
     "ironore",
     "coal",
     "bauxite",
     "copperore",
     "lithiumOre",
     "rareMetal"
    ]
   }
  },
  "lanes": {
   "aromatics": {
    "3": 2081
   },
   "fine": {
    "4": 918
   },
   "deriv": {
    "4": 1128
   },
   "c1": {
    "3": 2291
   },
   "smelt": {
    "4": 708,
    "5": 1024
   },
   "copper": {
    "3": 1205,
    "4": 1338
   },
   "casting": {
    "4": 1728
   },
   "resin": {
    "5": 1624
   },
   "fibern": {
    "5": 814
   },
   "hull": {
    "4": 2298,
    "5": 2224
   },
   "wire": {
    "5": 1834
   },
   "minv": {
    "6": 1488
   },
   "solid": {
    "6": 435
   },
   "eng": {
    "6": 2182
   },
   "cablen": {
    "6": 858
   },
   "body": {
    "6": 1458,
    "7": 1409
   },
   "ecu": {
    "7": 1166
   },
   "tire": {
    "5": 1414,
    "6": 1428,
    "7": 1379
   },
   "pwr": {
    "7": 1860
   },
   "explo": {
    "5": 2434,
    "6": 2392
   }
  },
  "config": {
   "ticketSteps": [
    150000,
    166000,
    183000,
    202000,
    224000,
    247000,
    273000,
    302000,
    334000,
    369000,
    407000,
    450000,
    498000,
    550000,
    608000,
    672000,
    742000,
    820000,
    906000,
    1002000,
    1107000,
    1223000,
    1352000,
    1494000,
    1651000,
    1824000,
    2016000,
    2228000,
    2462000,
    2720000,
    3006000,
    3322000,
    3671000,
    4057000,
    4484000,
    4955000,
    5476000,
    6051000,
    6687000,
    7390000,
    8166000,
    9024000,
    9973000,
    11021000,
    12179000,
    13459000,
    14874000,
    16437000,
    18164000,
    20073000,
    22182000,
    24513000,
    27090000,
    29937000,
    33083000,
    36559000,
    40401000,
    44647000,
    49339000,
    54525000,
    60255000,
    66587000,
    73585000,
    81318000,
    89863000,
    99307000,
    109744000,
    121277000,
    134022000,
    148107000,
    163672000,
    180872000,
    199880000,
    220886000,
    244099000,
    269752000,
    298101000,
    329429000,
    364049000,
    402307000,
    444587000,
    491309000,
    542941000,
    600000000
   ]
  }
 },
 "resources": {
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
  "aiDefense": {
   "tier": 3,
   "basePrice": 120000000.0,
   "marketDepth": 20
  },
  "aircraft": {
   "tier": 3,
   "basePrice": 1500000.0,
   "marketDepth": 3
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
  "alloy": {
   "tier": 3,
   "basePrice": 900.0,
   "marketDepth": 800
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
  "aluminum": {
   "tier": 3,
   "basePrice": 354.0,
   "marketDepth": 4159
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
  "bauxite": {
   "tier": 3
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
  "cable": {
   "tier": 3,
   "basePrice": 4060.0,
   "marketDepth": 3000
  },
  "car": {
   "tier": 3,
   "basePrice": 20120.0,
   "marketDepth": 1680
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
  "clothing": {
   "basePrice": 4800,
   "marketDepth": 1190,
   "tier": 3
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
  "coal": {
   "tier": 3
  },
  "commGear": {
   "tier": 3,
   "marketDepth": 18000
  },
  "copper": {
   "tier": 3,
   "basePrice": 710.0,
   "marketDepth": 1500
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
  "copperore": {
   "tier": 3
  },
  "detergent": {
   "basePrice": 2600,
   "marketDepth": 2550,
   "tier": 3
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
  "ev": {
   "tier": 3,
   "basePrice": 42740.0,
   "marketDepth": 1040
  },
  "explosive": {
   "basePrice": 2800,
   "marketDepth": 1530,
   "tier": 3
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
  "fiber": {
   "basePrice": 2180.0,
   "marketDepth": 3740,
   "tier": 3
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
  "glass": {
   "tier": 3,
   "marketDepth": 36000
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
  "ironore": {
   "tier": 3
  },
  "lithium": {
   "tier": 3,
   "marketDepth": 2000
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
  "lithiumOre": {
   "tier": 3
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
  "naphtha": {
   "tier": 3
  },
  "naturalGas": {
   "tier": 3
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
  "offshore": {
   "tier": 3,
   "basePrice": 24000000.0,
   "marketDepth": 20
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
  "plastic": {
   "basePrice": 1100,
   "marketDepth": 8500,
   "tier": 3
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
  "powerEquip": {
   "tier": 3,
   "basePrice": 76910.0,
   "marketDepth": 150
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
  "rareMetal": {
   "tier": 3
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
  "rocket": {
   "tier": 3,
   "basePrice": 2400000.0,
   "marketDepth": 2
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
  "rubber": {
   "basePrice": 950.0,
   "marketDepth": 5950,
   "tier": 3
  },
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
  "semiconductor": {
   "tier": 3,
   "marketDepth": 10400
  },
  "ship": {
   "tier": 3,
   "basePrice": 2859390.0,
   "marketDepth": 1
  },
  "silica": {
   "tier": 3,
   "marketDepth": 20000000
  },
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
  "steel": {
   "tier": 3,
   "basePrice": 110.0,
   "marketDepth": 8000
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
  "surfactant": {
   "basePrice": 1020.0,
   "marketDepth": 5950,
   "tier": 3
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
  "tire": {
   "basePrice": 2600,
   "marketDepth": 3740,
   "tier": 3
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
  "weapon": {
   "tier": 3,
   "basePrice": 8720.0,
   "marketDepth": 900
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
  },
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
  },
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
  },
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
  },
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
  },
  "steel": {
   "name": "鋼材",
   "inputs": {
    "ironore": 1.6,
    "coal": 0.8
   },
   "outputs": {
    "steel": 1
   },
   "opexPerUnit": 53.4,
   "energyShare": 0.12,
   "speed": 0.859
  },
  "alloy": {
   "name": "合金",
   "inputs": {
    "steel": 1.0
   },
   "outputs": {
    "alloy": 1
   },
   "opexPerUnit": 417.0,
   "energyShare": 0.12,
   "speed": 0.119
  },
  "hullBlock": {
   "name": "船体ブロック",
   "inputs": {
    "steel": 1.0
   },
   "outputs": {
    "hullBlock": 1
   },
   "opexPerUnit": 1250.5,
   "energyShare": 0.12,
   "speed": 1.949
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
   "opexPerUnit": 36401.8,
   "energyShare": 0.12,
   "speed": 0.349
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
   "opexPerUnit": 27749.6,
   "energyShare": 0.12,
   "speed": 0.466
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
   "opexPerUnit": 55123.6,
   "energyShare": 0.12,
   "speed": 0.233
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
   "opexPerUnit": 92462.1,
   "energyShare": 0.12,
   "speed": 0.14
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
   "opexPerUnit": 46571.2,
   "energyShare": 0.12,
   "speed": 0.437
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
   "opexPerUnit": 13828.0,
   "energyShare": 0.12,
   "speed": 0.279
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
   "opexPerUnit": 211566.9,
   "energyShare": 0.12,
   "speed": 4.205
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
   "opexPerUnit": 9206.0,
   "energyShare": 0.12,
   "speed": 0.456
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
   "speed": 4.703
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
   "speed": 4.899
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
   "opexPerUnit": 1044.8,
   "energyShare": 0.12,
   "speed": 0.557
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
   "opexPerUnit": 8331492.0,
   "energyShare": 0.12,
   "speed": 0.84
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
   "opexPerUnit": 42886056.0,
   "energyShare": 0.12,
   "speed": 2.443
  },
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
    "agrochem",
    "apiP"
   ],
   "throughput": 4.0
  },
  "steelMill": {
   "recipes": [
    "steelPlate",
    "steelSection",
    "steelPipe",
    "steel",
    "alloy"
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
  },
  "kiln": {
   "recipes": [
    "silicon",
    "silicaGlass"
   ],
   "throughput": 8.0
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
  },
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
  },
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
  },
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
  },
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
  },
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
  },
  "hullBlockFactory": {
   "retired": false,
   "cost": 2450000,
   "fixedPerMonth": 9800,
   "tier": 3
  },
  "engineTurbineFactory": {
   "retired": false,
   "cost": 4800000,
   "fixedPerMonth": 19200,
   "tier": 3
  },
  "airframeFactory": {
   "retired": false,
   "cost": 6000000,
   "fixedPerMonth": 24000,
   "tier": 3
  },
  "guidanceElectronicsFactory": {
   "retired": false,
   "cost": 4000000,
   "fixedPerMonth": 16000,
   "tier": 3
  },
  "shipyard": {
   "retired": false,
   "cost": 21000000,
   "fixedPerMonth": 84000,
   "tier": 3
  },
  "powerEquipFactory": {
   "retired": false,
   "cost": 8000000,
   "fixedPerMonth": 32000,
   "tier": 3
  },
  "aircraftFactory": {
   "retired": false,
   "cost": 28000000,
   "fixedPerMonth": 112000,
   "tier": 3
  },
  "rocketFactory": {
   "retired": false,
   "cost": 28000000,
   "fixedPerMonth": 112000,
   "tier": 3
  },
  "munitionsFactory": {
   "retired": false,
   "cost": 4800000,
   "fixedPerMonth": 19200,
   "tier": 3
  },
  "offshoreFactory": {
   "retired": false,
   "cost": 56000000,
   "fixedPerMonth": 224000,
   "tier": 3
  },
  "aiDefenseFactory": {
   "retired": false,
   "cost": 84000000,
   "fixedPerMonth": 336000,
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
  "fluorite",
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
  "recycledAl",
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
  "apiP",
  "tablet",
  "generic",
  "inhaler",
  "cellCulture",
  "mAb",
  "injectable",
  "biologic",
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
  "adEv",
  "hullBlock",
  "gasTurbine",
  "marineEngine",
  "aeroEngine",
  "rocketEngine",
  "airframe",
  "guidance",
  "silicaGlass",
  "preform",
  "opticFiber",
  "opticCable",
  "opticParts",
  "baseStation",
  "netService"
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
  },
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
  },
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
  },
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
  },
  "cert_ship": {
   "name": "船級認証",
   "icon": "⚓",
   "cost": 4000000,
   "months": 24,
   "desc": "造船・洋上プラットフォームの工場を開けるようになる。",
   "noLab": true
  },
  "cert_air": {
   "name": "型式証明（航空機）",
   "icon": "🛩️",
   "cost": 12000000,
   "months": 48,
   "desc": "航空機の工場を開けるようになる。",
   "noLab": true
  },
  "cert_rock": {
   "name": "打上げ・安全認証（ロケット）",
   "icon": "🚀",
   "cost": 12000000,
   "months": 48,
   "requires": [
    "cert_air"
   ],
   "desc": "ロケットの工場を開けるようになる。",
   "noLab": true
  },
  "cert_def": {
   "name": "防衛装備の認証",
   "icon": "🎖️",
   "cost": 8000000,
   "months": 36,
   "desc": "兵器・AI防衛システムの工場を開けるようになる。",
   "noLab": true
  },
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
 "researchSlots": 4,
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
   },
   "heavy_parts": {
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
   "basic",
   "deriv",
   "func",
   "life",
   "iron",
   "nonfe",
   "hv",
   "mat",
   "fab",
   "apiseg",
   "drug",
   "parts",
   "mod",
   "veh",
   "heavy_parts",
   "energy",
   "aero",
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
   "agrochem": "life",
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
   "lithiumCmp": "hv",
   "silicon": "mat",
   "hpSilicon": "mat",
   "wafer": "mat",
   "chipG1": "fab",
   "chipG2": "fab",
   "chipG3": "fab",
   "chipG4": "fab",
   "chipG5": "fab",
   "chipG6": "fab",
   "chip": "fab",
   "supercomp": "fab",
   "apiP": "apiseg",
   "cellCulture": "apiseg",
   "mAb": "apiseg",
   "tablet": "drug",
   "generic": "drug",
   "inhaler": "drug",
   "injectable": "drug",
   "biologic": "drug",
   "glass": "drug",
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
   "adEv": "veh",
   "steel": "heavy_parts",
   "alloy": "heavy_parts",
   "hullBlock": "heavy_parts",
   "gasTurbine": "heavy_parts",
   "marineEngine": "heavy_parts",
   "aeroEngine": "heavy_parts",
   "rocketEngine": "heavy_parts",
   "airframe": "heavy_parts",
   "guidance": "heavy_parts",
   "ship": "energy",
   "powerEquip": "energy",
   "offshore": "energy",
   "aircraft": "aero",
   "rocket": "aero",
   "weapon": "aero",
   "aiDefense": "aero",
   "semiconductor": "aero",
   "commGear": "aero",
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
   "activeIngredientFactory": "life",
   "steelMill": "iron",
   "eafMill": "iron",
   "hydrogenSteelMill": "iron",
   "recyclingFactory": "iron",
   "aluminaRefinery": "nonfe",
   "aluminumSmelter": "nonfe",
   "copperSmelter": "nonfe",
   "cableFactory": "nonfe",
   "specialSteelFactory": "hv",
   "rareMetalRefinery": "hv",
   "kiln": "mat",
   "polysiliconFactory": "mat",
   "waferFactory": "mat",
   "fab1": "fab",
   "fab2": "fab",
   "fab3": "fab",
   "backendFactory": "fab",
   "supercomputerCenter": "fab",
   "bioCultureFactory": "apiseg",
   "bioPurifyFactory": "apiseg",
   "pharmaFactory": "drug",
   "genericDrugFactory": "drug",
   "inhalerFactory": "drug",
   "sterileInjectableFactory": "drug",
   "trialCenter": "drug",
   "gmpFacility": "drug",
   "coldChainCenter": "drug",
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
   "dealerNetwork": "veh",
   "hullBlockFactory": "heavy_parts",
   "engineTurbineFactory": "heavy_parts",
   "airframeFactory": "heavy_parts",
   "guidanceElectronicsFactory": "heavy_parts",
   "shipyard": "energy",
   "powerEquipFactory": "energy",
   "offshoreFactory": "energy",
   "aircraftFactory": "aero",
   "rocketFactory": "aero",
   "munitionsFactory": "aero",
   "aiDefenseFactory": "aero",
   "preformFactory": "glass",
   "fiberFactory": "glass",
   "opticalPartsFactory": "glass",
   "opticalCableFactory": "net",
   "baseStationFactory": "net",
   "networkOpsCenter": "net"
  }
 },
 "removeBuildings": [
  "batteryFactory",
  "buildmatFactory",
  "coldChainCenter",
  "colonyFactory",
  "commGearFactory",
  "dealerNetwork",
  "gmpFacility",
  "harnessFactory",
  "inspectionCenter",
  "motorFactory",
  "paperMill",
  "pcFactory",
  "satelliteFactory",
  "sawmill",
  "semiconductorFactory",
  "trialCenter",
  "vehicleLogistics"
 ],
 "goal": {
  "projects": [
   "carbonFiber",
   "greenSteel",
   "supercomp",
   "biologic",
   "adEv",
   "offshore",
   "aiDefense",
   "netService"
  ],
  "specGoal": true,
  "target": 8000000000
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
    "activeIngredientFactory": 0.3,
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
   "chance": 0.0015,
   "down": [
    2,
    4
   ],
   "repair": 0.06,
   "insured": 0.3,
   "premium": 6e-05
  }
 },
 "orders": {
  "maxOffers": 4,
  "maxActive": 5,
  "every": 2,
  "life": 6,
  "advance": 0.2,
  "penalty": 0.3,
  "items": {
   "gasTurbine": {
    "w": 2,
    "months": [
     8,
     18
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.1,
     1.3
    ]
   },
   "marineEngine": {
    "w": 2,
    "months": [
     8,
     18
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.1,
     1.3
    ]
   },
   "aeroEngine": {
    "w": 2,
    "months": [
     10,
     24
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.1,
     1.3
    ]
   },
   "rocketEngine": {
    "w": 1,
    "months": [
     12,
     30
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.15,
     1.4
    ]
   },
   "airframe": {
    "w": 2,
    "months": [
     10,
     24
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.1,
     1.3
    ]
   },
   "weapon": {
    "w": 2,
    "months": [
     6,
     14
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.15,
     1.35
    ]
   },
   "powerEquip": {
    "w": 2,
    "months": [
     12,
     30
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.1,
     1.3
    ]
   },
   "ship": {
    "w": 2,
    "months": [
     18,
     42
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.12,
     1.35
    ]
   },
   "aircraft": {
    "w": 2,
    "months": [
     18,
     36
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.12,
     1.35
    ]
   },
   "rocket": {
    "w": 1,
    "months": [
     24,
     48
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.2,
     1.5
    ]
   },
   "offshore": {
    "w": 1,
    "months": [
     24,
     48
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.2,
     1.5
    ]
   },
   "aiDefense": {
    "w": 1,
    "months": [
     24,
     60
    ],
    "share": [
     0.4,
     0.7
    ],
    "premium": [
     1.2,
     1.5
    ]
   }
  }
 },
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
