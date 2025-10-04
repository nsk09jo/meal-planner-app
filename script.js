/*
 * メインのスクリプト
 *
 * このファイルでは、ユーザー入力を受け取り、レシピの組み合わせを探索して
 * ベストな 1 週間分の献立と買い物リストを生成します。栄養バランスの制約や
 * コスト最小化などのロジックも含まれています。
 */

// 栄養の制約値（週単位）
const WEEKLY_CONSTRAINTS = {
  cal: { min: 3500, max: 5000 },
  protein: { min: 100 },
  fat: { max: 200 },
  carbs: { min: 350 },
  fiber: { min: 20 },
  salt: { max: 20 }
};

// 日本語の曜日名
const DAYS = ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日', '日曜日'];

// イベントリスナー: フォーム送信時に計画を生成する
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('planner-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const familySize = parseInt(document.getElementById('family-size').value, 10);
    const budget = parseInt(document.getElementById('budget').value, 10);
    const plan = generateWeeklyPlan(familySize);
    displayPlan(plan, familySize, budget);
  });
});

/**
 * 7 食分の最適なレシピの組み合わせを計算する。
 * @param {number} familySize 家族人数
 * @returns {object} 組み合わせ結果 { recipes: array, totals: object }
 */
function generateWeeklyPlan(familySize) {
  let best = null;
  const n = recipes.length;
  // 再帰的に 7 つのレシピを選ぶ（10C7 = 120 通り）
  function backtrack(start, combo) {
    if (combo.length === 7) {
      const totals = calculateTotals(combo);
      if (!isValidTotals(totals)) return;
      if (best === null || totals.cost < best.totals.cost) {
        best = { recipes: combo.slice(), totals };
      }
      return;
    }
    for (let i = start; i < n; i++) {
      combo.push(i);
      backtrack(i + 1, combo);
      combo.pop();
    }
  }
  backtrack(0, []);
  return best;
}

/**
 * レシピのインデックス配列から合計値を計算する。
 * @param {number[]} combo レシピのインデックス配列
 * @returns {object} 合計コストと栄養値
 */
function calculateTotals(combo) {
  const totals = { cost: 0, cal: 0, protein: 0, fat: 0, carbs: 0, fiber: 0, salt: 0 };
  combo.forEach(idx => {
    const r = recipes[idx];
    totals.cost += r.cost;
    totals.cal += r.nutrients.cal;
    totals.protein += r.nutrients.protein;
    totals.fat += r.nutrients.fat;
    totals.carbs += r.nutrients.carbs;
    totals.fiber += r.nutrients.fiber;
    totals.salt += r.nutrients.salt;
  });
  return totals;
}

/**
 * 合計栄養値が制約を満たすかどうか判定する。
 * @param {object} totals 合計栄養値
 * @returns {boolean} 満たす場合 true
 */
function isValidTotals(totals) {
  const c = WEEKLY_CONSTRAINTS;
  if (totals.cal < c.cal.min || totals.cal > c.cal.max) return false;
  if (totals.protein < c.protein.min) return false;
  if (totals.fat > c.fat.max) return false;
  if (totals.carbs < c.carbs.min) return false;
  if (totals.fiber < c.fiber.min) return false;
  if (totals.salt > c.salt.max) return false;
  return true;
}

/**
 * 計画を画面に表示する。
 * @param {object} plan 計画結果 { recipes, totals }
 * @param {number} familySize 家族人数
 * @param {number} budget 予算
 */
function displayPlan(plan, familySize, budget) {
  const output = document.getElementById('plan-output');
  output.innerHTML = '';
  if (!plan) {
    output.innerHTML = '<div class="warning">条件を満たす献立の組み合わせが見つかりませんでした。</div>';
    return;
  }
  // 日替わり献立表
  const table = document.createElement('table');
  table.className = 'plan-table';
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const dayHeader = document.createElement('th');
  dayHeader.textContent = '曜日';
  const recipeHeader = document.createElement('th');
  recipeHeader.textContent = 'メニュー';
  headerRow.appendChild(dayHeader);
  headerRow.appendChild(recipeHeader);
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  plan.recipes.forEach((idx, i) => {
    const row = document.createElement('tr');
    const dayCell = document.createElement('td');
    dayCell.textContent = DAYS[i];
    const recipeCell = document.createElement('td');
    recipeCell.textContent = recipes[idx].name;
    row.appendChild(dayCell);
    row.appendChild(recipeCell);
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  output.appendChild(table);
  // 合計コスト・予算
  const totalCost = plan.totals.cost * familySize;
  const costParagraph = document.createElement('p');
  costParagraph.innerHTML = `合計コスト: <strong>${totalCost.toLocaleString()}円</strong> (1人あたり ${plan.totals.cost.toLocaleString()}円)`;
  output.appendChild(costParagraph);
  if (budget < totalCost) {
    const warn = document.createElement('div');
    warn.className = 'warning';
    warn.textContent = '※ 予算を超えています。';
    output.appendChild(warn);
  }
  // 食材リスト
  const list = aggregateIngredients(plan.recipes, familySize);
  const ingredientsDiv = document.createElement('div');
  ingredientsDiv.className = 'ingredients-list';
  const listTitle = document.createElement('h2');
  listTitle.textContent = '買い物リスト';
  ingredientsDiv.appendChild(listTitle);
  const ul = document.createElement('ul');
  Object.keys(list).forEach(key => {
    const { qty, unit } = list[key];
    const li = document.createElement('li');
    li.textContent = `${key}: ${qty.toFixed(1)}${unit}`;
    ul.appendChild(li);
  });
  ingredientsDiv.appendChild(ul);
  output.appendChild(ingredientsDiv);
}

/**
 * 選択されたレシピに基づき、材料を集計する。
 * 家族人数に応じて数量を乗算する。
 *
 * @param {number[]} selectedIndices レシピのインデックス配列
 * @param {number} familySize 人数
 * @returns {Object} { [ingredientName]: { qty, unit } }
 */
function aggregateIngredients(selectedIndices, familySize) {
  const result = {};
  selectedIndices.forEach(idx => {
    const recipe = recipes[idx];
    recipe.ingredients.forEach(item => {
      const scaledQty = item.qty * familySize;
      if (!result[item.name]) {
        result[item.name] = { qty: scaledQty, unit: item.unit };
      } else {
        // 同じ単位なら単純加算。単位が異なる場合は単位を保持せずに加算。
        if (result[item.name].unit === item.unit) {
          result[item.name].qty += scaledQty;
        } else {
          // 単位が異なる場合は、区別のため単位を '複数' に変更
          result[item.name].qty += scaledQty;
          result[item.name].unit = ''; // 単位混在のため空にする
        }
      }
    });
  });
  return result;
}