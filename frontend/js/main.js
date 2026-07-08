// ===== PRODUCT LISTING PAGE =====
let allProducts = [];
let currentCategory = 'all';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', async () => {
  await loadCategories();
  await loadProducts();
  setupSearch();
});

async function loadCategories() {
  try {
    const categories = await apiRequest('/products/categories');
    const container = document.getElementById('category-filters');
    if (!container) return;

    container.innerHTML = `
      <button class="filter-btn active" onclick="filterByCategory('all', this)">All</button>
      ${categories.map(cat => `
        <button class="filter-btn" onclick="filterByCategory('${cat}', this)">${cat}</button>
      `).join('')}
    `;
  } catch (err) {
    console.error('Failed to load categories:', err);
  }
}

async function loadProducts() {
  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('product-count');
  if (!grid) return;

  // Show skeleton
  grid.innerHTML = Array(8).fill(0).map(() => `
    <div class="skeleton">
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-line"></div>
        <div class="skeleton-line short"></div>
        <div class="skeleton-line short"></div>
      </div>
    </div>
  `).join('');

  try {
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (currentCategory !== 'all') params.append('category', currentCategory);

    allProducts = await apiRequest(`/products?${params}`);
    if (countEl) countEl.textContent = `${allProducts.length} products`;
    renderProducts(allProducts);
  } catch (err) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="icon">⚠️</div>
      <h3>Failed to load products</h3>
      <p>Make sure the backend server is running on port 5000</p>
    </div>`;
  }
}

function renderProducts(products) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="icon">🔍</div>
      <h3>No products found</h3>
      <p>Try a different search or category</p>
    </div>`;
    return;
  }

  grid.innerHTML = products.map(p => `
    <div class="product-card" onclick="window.location.href='/product.html?id=${p.id}'">
      <div class="product-img-wrap">
        <img src="${p.image_url}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/16161f/7c3aed?text=Product'">
        <span class="product-category-badge">${p.category}</span>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.description}</div>
        <div class="product-meta">
          <div class="product-price">${formatPrice(p.price)}</div>
          <div class="product-rating">★ ${p.rating}</div>
        </div>
        <button class="btn btn-primary btn-full" onclick="handleAddToCart(event, ${JSON.stringify(p).replace(/"/g, '&quot;')})">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function handleAddToCart(event, product) {
  event.stopPropagation();
  addToCart(product);
}

function filterByCategory(category, btn) {
  currentCategory = category;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  loadProducts();
}

function setupSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      searchQuery = input.value.trim();
      loadProducts();
    }, 400);
  });
}
