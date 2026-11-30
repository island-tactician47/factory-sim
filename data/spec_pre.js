// 特化モードの最初の状態：特化前のツリー（data/tree_pre.js）を、特化の overlay にする。手で書き換える場所は tree_pre.js（位置は tools/layout_tree.py）。
// 共通の根：精製所・窯業は1周目のノードをそのまま使い、鉱山・鉱区だけ新しく作る。キー工場のノードは、選ぶと特化が決まる（specKey）。
// 特化前に建てられる工場は、窯業工場だけ（精製所・油井・鉱山・倉庫・発電所などの工場でない施設は、そのまま）。
window.GAME_DATA = window.GAME_DATA || {};
(function () {
  const P = GAME_DATA.treePre, nodes = {};
  for (const id in P.nodes) {
    const d = P.nodes[id];
    if (id === 'refinery' || id === 'kiln') continue;   // 元のノードを残す（keep）。位置だけ下で合わせる
    if (d.specKey) nodes[id] = { x: d.x, color: d.color, name: d.name, icon: d.icon, tier: d.tier, needs: d.needs.slice(), specKey: d.specKey, tickets: 0, note: d.note };
  }
  nodes.mine = { x: P.nodes.mine.x, color: P.nodes.mine.color, name: P.nodes.mine.name, icon: P.nodes.mine.icon, tier: 1, needs: [], auto: true, legacyTier: 3,
                 buildings: ['warehouse_bulk', 'warehouse_goods', 'powerPlant'], recipes: [], resources: ['ironore', 'coal', 'bauxite', 'copperore', 'lithiumOre', 'rareMetal'] };
  const factories = Object.keys(GAME_DATA.buildings).filter(k => GAME_DATA.buildings[k].category === 'factory' && k !== 'kiln');
  GAME_DATA.specs.pre.ready = true;
  GAME_DATA.specs.pre.botPlan = [];
  GAME_DATA.specs.pre.overlay = {
    tree: { keep: ['refinery', 'kiln'], nodes, lanes: P.lanes },
    removeBuildings: factories, goal: { projects: [] }
  };
  // 残した2つのノード（精製所・窯業）の横の位置は、特化前のツリーの計算結果に合わせる（applySpec のあとで当てる）
  GAME_DATA.specs.pre.xs = { refinery: P.nodes.refinery.x, kiln: P.nodes.kiln.x };
})();
