/**
 * Healthy Kitchen — app.js
 * Loads recipes from recipes.json, renders cards, handles search/filter, and
 * opens a modal with full recipe details.
 */

const CATEGORY_ICONS = {
  breakfast: '🌅',
  lunch:     '🥗',
  dinner:    '🍽️',
  snack:     '🍎',
};

let allRecipes = [];

// ── Fetch & bootstrap ──────────────────────────────────────────────────────

async function init() {
  try {
    const res = await fetch('recipes.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    allRecipes = await res.json();
    render(allRecipes);
  } catch (err) {
    console.error('Failed to load recipes:', err);
    document.getElementById('recipe-grid').innerHTML =
      '<p style="color:red; grid-column:1/-1">Could not load recipes. Please try again later.</p>';
  }
}

// ── Render helpers ─────────────────────────────────────────────────────────

function render(recipes) {
  const grid = document.getElementById('recipe-grid');
  const summary = document.getElementById('results-summary');
  const noResults = document.getElementById('no-results');

  grid.innerHTML = '';

  if (recipes.length === 0) {
    noResults.style.display = 'block';
    summary.textContent = '';
    return;
  }

  noResults.style.display = 'none';
  summary.textContent = `Showing ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''}`;

  recipes.forEach(recipe => {
    const card = buildCard(recipe);
    grid.appendChild(card);
  });
}

function buildCard(recipe) {
  const icon = CATEGORY_ICONS[recipe.category] || '🍴';

  const card = document.createElement('article');
  card.className = 'recipe-card';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `View details for ${recipe.name}`);

  card.innerHTML = `
    <div class="card-header">
      <h2>${icon} ${escHtml(recipe.name)}</h2>
      <div class="card-meta">
        <span>⏱ ${recipe.prepTime} min</span>
        <span>🔥 ${recipe.calories} kcal</span>
        <span>👤 ${recipe.servings} serving${recipe.servings !== 1 ? 's' : ''}</span>
      </div>
    </div>
    <div class="card-body">
      <div class="tag-list">
        ${recipe.tags.map(t => `<span class="tag">${escHtml(t)}</span>`).join('')}
      </div>
      <div class="nutrition-row">
        <span><strong>${recipe.nutrition.protein}</strong>Protein</span>
        <span><strong>${recipe.nutrition.carbs}</strong>Carbs</span>
        <span><strong>${recipe.nutrition.fat}</strong>Fat</span>
        <span><strong>${recipe.nutrition.fiber}</strong>Fiber</span>
      </div>
    </div>
    <div class="card-footer">
      <button class="btn-details" data-id="${recipe.id}">View Recipe</button>
    </div>
  `;

  card.querySelector('.btn-details').addEventListener('click', (e) => {
    e.stopPropagation();
    openModal(recipe.id);
  });

  card.addEventListener('click', () => openModal(recipe.id));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') openModal(recipe.id);
  });

  return card;
}

// ── Modal ──────────────────────────────────────────────────────────────────

function openModal(id) {
  const recipe = allRecipes.find(r => r.id === id);
  if (!recipe) return;

  const icon = CATEGORY_ICONS[recipe.category] || '🍴';
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  content.innerHTML = `
    <div class="modal-title">
      <h2>${icon} ${escHtml(recipe.name)}</h2>
      <button class="modal-close" aria-label="Close modal">&times;</button>
    </div>
    <div class="modal-body">
      <div class="modal-meta">
        <span>📂 ${capitalise(recipe.category)}</span>
        <span>⏱ ${recipe.prepTime} min prep</span>
        <span>🔥 ${recipe.calories} kcal</span>
        <span>👤 ${recipe.servings} serving${recipe.servings !== 1 ? 's' : ''}</span>
      </div>

      <div class="modal-section">
        <h3>Ingredients</h3>
        <ul>
          ${recipe.ingredients.map(i => `<li>${escHtml(i)}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h3>Instructions</h3>
        <ol>
          ${recipe.instructions.map(s => `<li>${escHtml(s)}</li>`).join('')}
        </ol>
      </div>

      <div class="modal-section">
        <h3>Nutrition per serving</h3>
        <div class="modal-nutrition">
          <div class="nut-box"><strong>${recipe.nutrition.protein}</strong><span>Protein</span></div>
          <div class="nut-box"><strong>${recipe.nutrition.carbs}</strong><span>Carbs</span></div>
          <div class="nut-box"><strong>${recipe.nutrition.fat}</strong><span>Fat</span></div>
          <div class="nut-box"><strong>${recipe.nutrition.fiber}</strong><span>Fiber</span></div>
        </div>
      </div>

      <div class="modal-section">
        <h3>Tags</h3>
        <div class="tag-list" style="margin-top:0.4rem">
          ${recipe.tags.map(t => `<span class="tag">${escHtml(t)}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  content.querySelector('.modal-close').addEventListener('click', closeModal);
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Search & filter ────────────────────────────────────────────────────────

function filterRecipes() {
  const query = document.getElementById('search-input').value.toLowerCase().trim();
  const category = document.getElementById('category-filter').value;

  const filtered = allRecipes.filter(recipe => {
    const matchesCategory = !category || recipe.category === category;
    const matchesQuery =
      !query ||
      recipe.name.toLowerCase().includes(query) ||
      recipe.tags.some(t => t.toLowerCase().includes(query)) ||
      recipe.ingredients.some(i => i.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  render(filtered);
}

// ── Utility ────────────────────────────────────────────────────────────────

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ── Event wiring ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  init();

  document.getElementById('search-input').addEventListener('input', filterRecipes);
  document.getElementById('category-filter').addEventListener('change', filterRecipes);

  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
