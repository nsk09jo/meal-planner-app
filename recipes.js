/*
 * レシピデータセット
 *
 * このデータセットには 10 種類の料理が含まれています。
 * 各レシピは、名称、コスト（1人分の概算円額）、栄養成分値、
 * そして必要となる材料リストを定義しています。
 * 栄養値はデモ用の近似値であり、実際の料理における値を保証するものではありません。
 */

const recipes = [
  {
    name: 'グリルドサーモン',
    cost: 500,
    nutrients: { cal: 450, protein: 30, fat: 25, carbs: 0, fiber: 0, salt: 1 },
    ingredients: [
      { name: 'サーモン', qty: 200, unit: 'g' },
      { name: 'しょうゆ', qty: 10, unit: 'ml' },
      { name: 'みりん', qty: 10, unit: 'ml' },
      { name: '野菜', qty: 100, unit: 'g' }
    ]
  },
  {
    name: '照り焼きチキン',
    cost: 400,
    nutrients: { cal: 600, protein: 35, fat: 15, carbs: 70, fiber: 2, salt: 2 },
    ingredients: [
      { name: '鶏もも肉', qty: 200, unit: 'g' },
      { name: 'しょうゆ', qty: 15, unit: 'ml' },
      { name: '砂糖', qty: 10, unit: 'g' },
      { name: 'ごはん', qty: 150, unit: 'g' }
    ]
  },
  {
    name: '野菜炒め',
    cost: 300,
    nutrients: { cal: 300, protein: 10, fat: 10, carbs: 40, fiber: 5, salt: 1.5 },
    ingredients: [
      { name: 'ミックス野菜', qty: 200, unit: 'g' },
      { name: 'とうふ', qty: 50, unit: 'g' },
      { name: 'オリーブオイル', qty: 10, unit: 'ml' },
      { name: 'しょうゆ', qty: 10, unit: 'ml' }
    ]
  },
  {
    name: '豆腐サラダ',
    cost: 250,
    nutrients: { cal: 200, protein: 12, fat: 8, carbs: 10, fiber: 3, salt: 1 },
    ingredients: [
      { name: 'とうふ', qty: 100, unit: 'g' },
      { name: 'グリーンリーフ', qty: 100, unit: 'g' },
      { name: 'ドレッシング', qty: 20, unit: 'ml' }
    ]
  },
  {
    name: 'ビーフカレー',
    cost: 550,
    nutrients: { cal: 700, protein: 25, fat: 30, carbs: 80, fiber: 4, salt: 3 },
    ingredients: [
      { name: '牛肉', qty: 150, unit: 'g' },
      { name: 'カレールウ', qty: 1, unit: '個' },
      { name: '野菜', qty: 200, unit: 'g' },
      { name: 'ごはん', qty: 150, unit: 'g' }
    ]
  },
  {
    name: '豚汁',
    cost: 350,
    nutrients: { cal: 400, protein: 20, fat: 10, carbs: 50, fiber: 2, salt: 2 },
    ingredients: [
      { name: '豚肉', qty: 100, unit: 'g' },
      { name: 'みそ', qty: 20, unit: 'g' },
      { name: '野菜', qty: 200, unit: 'g' },
      { name: 'ごはん', qty: 150, unit: 'g' }
    ]
  },
  {
    name: 'そばと天ぷら',
    cost: 450,
    nutrients: { cal: 550, protein: 15, fat: 20, carbs: 70, fiber: 3, salt: 3 },
    ingredients: [
      { name: 'そば', qty: 100, unit: 'g' },
      { name: '天ぷら粉', qty: 100, unit: 'g' },
      { name: 'エビ', qty: 50, unit: 'g' },
      { name: '野菜', qty: 100, unit: 'g' }
    ]
  },
  {
    name: '寿司弁当',
    cost: 600,
    nutrients: { cal: 500, protein: 25, fat: 15, carbs: 60, fiber: 2, salt: 2 },
    ingredients: [
      { name: '寿司飯', qty: 150, unit: 'g' },
      { name: '刺身', qty: 100, unit: 'g' },
      { name: '海苔', qty: 1, unit: '枚' },
      { name: '野菜', qty: 50, unit: 'g' }
    ]
  },
  {
    name: 'パスタマリナーラ',
    cost: 300,
    nutrients: { cal: 500, protein: 15, fat: 10, carbs: 80, fiber: 4, salt: 2 },
    ingredients: [
      { name: 'パスタ', qty: 100, unit: 'g' },
      { name: 'トマトソース', qty: 100, unit: 'g' },
      { name: 'オリーブオイル', qty: 10, unit: 'ml' },
      { name: '野菜', qty: 50, unit: 'g' }
    ]
  },
  {
    name: 'キヌアボウル',
    cost: 350,
    nutrients: { cal: 400, protein: 12, fat: 10, carbs: 60, fiber: 8, salt: 1.5 },
    ingredients: [
      { name: 'キヌア', qty: 100, unit: 'g' },
      { name: 'ひよこ豆', qty: 100, unit: 'g' },
      { name: '野菜', qty: 150, unit: 'g' },
      { name: 'ドレッシング', qty: 20, unit: 'ml' }
    ]
  }
];