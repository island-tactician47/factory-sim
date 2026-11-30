// 特化モードの一覧（2周目から選べる。設計は docs/特化モード設計.md）。選ぶと新規ゲームで、技術ツリー・レシピ・品目・建物を、overlay で上書きする。
// GAME_DATA.specs[id] = {
//   name, icon, line（1行の説明）, confirm（選ぶ前の確認画面に出す文）,
//   ready：true なら選べる（overlay が入っている）。false は「準備中」で、?dev= のときだけ選べる（試験用）
//   overlay：{ tree: { remove: [ノードid], nodes: { id: 定義 }（置き換え・追加）, config: {…} }, resources: { id: 定義 }, recipes: { id: 定義 }, plants: { 設備: 定義 }, buildings: { 設備: 部分定義（retired: false で建てられる） }, removeBuildings: [設備] }
// }
// overlay は data/spec_<id>.js が GAME_DATA.specs.<id>.overlay に入れる。s.spec が null のゲーム（1周目・旧セーブ）には、いっさい影響しない（Engine.applySpec(null) は元のデータに戻す）。
window.GAME_DATA = window.GAME_DATA || {};
GAME_DATA.specs = {
  // 特化モードの最初の状態（特化前のツリー data/tree_pre.js）。選べる特化ではない（hidden）。キー工場を選ぶと、Engine.chooseSpec で特化のツリーに替わる。overlay は data/spec_pre.js
  pre:    { name: '特化モード', icon: '🧭', ready: true, hidden: true, line: '共通の根（精製所・窯業・鉱山）から始めて、キー工場を選ぶと、その特化が決まる。', confirm: [] },
  // 大統合モード：7特化をすべてクリアすると遊べる（Engine.grandUnlocked）。overlay は data/spec_grand.js（tools/make_grand_spec.py が作る）。選ぶ入口はランチャーの専用カード（特化の一覧には出ない）。
  grand:  { name: '大統合', icon: '🌐', ready: true, hidden: true, grand: true, line: '7つの特化を1社にまとめる。化学・金属・半導体・製薬・自動車・重工・通信のすべてを、社内で回す。', confirm: [] },
  chem:   { name: '化学深特化', icon: '⚗️', ready: false, entry: { label: '化学・精密化学・火薬・洗剤・衣料・タイヤ', nodes: ['chem', 'fine', 'explo', 'detergent', 'clothing', 'tire'], min: 3 }, line: '上流の供給役。エチレン・芳香族・C1から、誘導品・半導体材料・電池材料まで。',
            confirm: ['精製所の次が、エチレン・芳香族・C1のプラントになる。', '金属・半導体・製薬・自動車・重工・通信の工場は、新しく建てられなくなる（すでにある工場は動き続ける）。', '鉄鉱石・金属・半導体などは、市場から買う形になる。', '一度選ぶと、後戻りできない。']},
  metal:  { name: '金属深特化', icon: '🔩', ready: false, entry: { label: '製鋼・アルミ・非鉄・電線・建材', nodes: ['steel', 'aluminum', 'copper', 'wire', 'buildmat'], min: 3 }, line: '上流の供給役。電炉・水素還元・アルミ・レアメタル・リサイクル。',
            confirm: ['鉄・アルミ・銅・レアメタルの工場が深くなる（電炉・水素還元・リサイクルなど）。', '化学・半導体・製薬・自動車・重工・通信の工場は、新しく建てられなくなる。', '一度選ぶと、後戻りできない。']},
  semi:   { name: '半導体特化', icon: '💾', ready: false, entry: { label: '窯業', nodes: ['kiln'], min: 1 }, line: '中流。シリコンから、ウエハ・ファブ・後工程・スーパーコンピュータまで。',
            confirm: ['高純度シリコン→ウエハ→第1〜3世代ファブ→後工程のラインが建てられる。', '材料（フォトレジスト・ガス）は、市場から買う。', '一度選ぶと、後戻りできない。']},
  pharma: { name: '製薬特化', icon: '💊', ready: false, entry: { label: '精密化学', nodes: ['fine'], min: 1 }, line: '最下流。原薬・製剤・バイオ・無菌注射、治験と品質管理。',
            confirm: ['原薬から、固形・吸入・バイオ・無菌注射まで、剤形ごとの工場が建てられる。', '治験センター・GMP施設・コールドチェーンの付帯施設も建てられる。', '一度選ぶと、後戻りできない。']},
  auto:   { name: '自動車特化', icon: '🚗', ready: false, entry: { label: '自動車', nodes: ['car'], min: 1 }, line: '最下流。鋳造・樹脂・モーター・電池から、車体・パワートレイン・組み立てまで。',
            confirm: ['部品の素（鋳造・樹脂・モーター・電池）→部品→組み立て、の3段の工場が建てられる。', '検査・完成車物流・販売店網の付帯施設も建てられる。', '一度選ぶと、後戻りできない。']},
  heavy:  { name: '重工特化', icon: '🏗️', ready: false, entry: { label: '製鋼', nodes: ['steel'], min: 1 }, line: '総合重工。船体・エンジン・タービン・航空機・誘導電子。受注生産。',
            confirm: ['船体ブロック・エンジンタービン・機体構造・誘導電子の工場が建てられる。', '造船・発電・航空機・ロケット・兵器の既存の工場に新レシピが入る。', '一度選ぶと、後戻りできない。']},
  comm:   { name: '通信特化', icon: '📡', ready: false, entry: { label: '窯業', nodes: ['kiln'], min: 1 }, line: '中流。光ファイバーから、通信機器・基地局・通信網の運用まで。',
            confirm: ['プリフォーム→光ファイバー→光ケーブル→光部品→基地局→通信網運用のラインが建てられる。', '一度選ぶと、後戻りできない。']}
};
