// 特化前のツリー（特化モードの最初に見えるツリー）。1周目のツリー（data/tree.js）とは別。設計は docs/特化モード設計.md §1（分岐の構造）、元の図は docs/七特化_関係図.png。
// 特化モードで始めると、まずこのツリーが見える：共通の根（窯業・精製所・鉱山・鉱区＝特化前に使える範囲。図の灰色）と、各特化の「キー工場」（入口）。
// キー工場を選ぶと、その特化が決まり、特化のツリー（data/spec_<id>.js）に替わる（Engine.chooseSpec）。同じ特化のキー工場は、どれを選んでも同じ特化になる。
// 位置：上流の化学・金属は根の直下、中流の半導体・通信は窯業の直下。下流（製薬・自動車・重工）は、化学・金属の線より下の段に置く（sub に、買う相手を書く）。
// 書式は data/tree.js と同じ（tools/layout_tree.py が x と lanes を計算し、tools/make_tree_png.py が図を作る。TREE_SRC=data/tree_pre.js TREE_VAR=GAME_DATA.treePre を付ける）。
// ノード：{ x, color, name, icon, tier, needs, specKey（キー工場なら、決まる特化の id）, sub（図に出す一言）, note（説明） }。名前に ★ は付けない（★は図の中の「新規に作る工場」のマーカーで、名前ではない）。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.treePre = {
  nodes: {
    kiln:        { x: 1163, color: '#c08a2e', name: '窯業',                 icon: '🧱', tier: 1, needs: [], sub: '共通', note: '珪石・石灰からガラス・セメント・シリコンを作る。半導体と通信の元。' },
    refinery:    { x: 1553, color: '#6b7b8c', name: '精製所',               icon: '🏭', tier: 1, needs: [], sub: '共通', note: '原油から石油製品（ナフサ・天然ガス）を作る。化学・製薬の元。' },
    mine:        { x: 593, color: '#7a6a58', name: '鉱山・鉱区',           icon: '⛏️', tier: 1, needs: [], sub: '共通', note: '鉄鉱石・石炭・ボーキサイト・銅鉱・レアメタル・リチウムを掘る。金属の元。' },
    k_preform:   { x: 1260, color: '#3a8fb7', name: 'プリフォーム工場',     icon: '📡', tier: 2, needs: ['kiln'], specKey: 'comm', sub: '通信（中流）', note: '光ファイバーの母材を作る。選ぶと通信特化になる。' },
    k_hpsi:      { x: 1080, color: '#222222', name: '高純度シリコン工場',   icon: '💾', tier: 2, needs: ['kiln'], specKey: 'semi', sub: '半導体（中流）', note: '高純度シリコンを作る。選ぶと半導体特化になる。' },
    k_ethylene:  { x: 1650, color: '#6a4c93', name: 'エチレンプラント',     icon: '🛢️', tier: 2, needs: ['refinery'], specKey: 'chem', sub: '化学深（上流）', note: 'エチレン・プロピレン・ブタジエンを作る。選ぶと化学深特化になる。' },
    k_aromatics: { x: 1470, color: '#6a4c93', name: '芳香族プラント',       icon: '⚗️', tier: 2, needs: ['refinery'], specKey: 'chem', sub: '化学深（上流）', note: 'ベンゼン・トルエン・キシレンを作る。選ぶと化学深特化になる。' },
    k_c1:        { x: 1830, color: '#6a4c93', name: 'C1プラント',           icon: '🧪', tier: 2, needs: ['refinery'], specKey: 'chem', sub: '化学深（上流）', note: 'メタノール・アンモニアを作る。選ぶと化学深特化になる。' },
    k_steel:     { x: 150, color: '#3d5a80', name: '一貫製鉄所',           icon: '🔩', tier: 2, needs: ['mine'], specKey: 'metal', sub: '金属深（上流）', note: '鉄鉱石から鋼材を作る。選ぶと金属深特化になる。' },
    k_recycle:   { x: 510, color: '#3d5a80', name: 'リサイクル工場',       icon: '♻️', tier: 2, needs: ['mine'], specKey: 'metal', sub: '金属深（上流）', note: '再生鋼・再生アルミを作る。選ぶと金属深特化になる。' },
    k_alumina:   { x: 690, color: '#3d5a80', name: 'アルミナ精製工場',     icon: '⚪', tier: 2, needs: ['mine'], specKey: 'metal', sub: '金属深（上流）', note: 'ボーキサイトからアルミナを作る。選ぶと金属深特化になる。' },
    k_copper:    { x: 870, color: '#3d5a80', name: '銅製錬所',             icon: '🔶', tier: 2, needs: ['mine'], specKey: 'metal', sub: '金属深（上流）', note: '銅鉱から銅を作る。選ぶと金属深特化になる。' },
    k_rare:      { x: 330, color: '#3d5a80', name: 'レアメタル精製工場',   icon: '💎', tier: 2, needs: ['mine'], specKey: 'metal', sub: '金属深（上流）', note: 'レアメタル・リチウム化合物を作る。選ぶと金属深特化になる。' },
    k_api:       { x: 1407, color: '#d6336c', name: '原薬工場',             icon: '💊', tier: 3, needs: ['refinery'], specKey: 'pharma', sub: '製薬（最下流）', note: '医薬品の原料（原薬）を作る。ファインケミカルは化学から買う。選ぶと製薬特化になる。' },
    k_casting:   { x: 1227, color: '#2a9d8f', name: '鋳造・鍛造工場',       icon: '🚗', tier: 3, needs: ['mine', 'refinery'], specKey: 'auto', sub: '自動車（最下流）', note: 'エンジンブロック・足回りの鋳造品を作る。鋼材は金属から買う。選ぶと自動車特化になる。' },
    k_hull:      { x: 1047, color: '#e07a1f', name: '船体ブロック工場',     icon: '🏗️', tier: 3, needs: ['mine', 'refinery'], specKey: 'heavy', sub: '重工（下流）', note: '船体ブロックを作る。鋼板は金属から買う。選ぶと重工特化になる。' },
  }
};

GAME_DATA.treePre.lanes = {   // 図の幹のレーン：{ 親id: { 段: x } }（tools/layout_tree.py が書く。親の幹が、途中の段で通る横位置）
  refinery: { 2: 1365 },
  mine: { 2: 975 }
};
// ゴール：（tools/layout_tree.py が、ここの前に lanes を書き込む目印）
