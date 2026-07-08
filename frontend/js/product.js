// ===== PRODUCT DETAIL PAGE =====
let currentProduct = null;
let qty = 1;

document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  if (!productId) return window.location.href = '/';
  await loadProduct(productId);
});

async function loadProduct(id) {
  const container = document.getElementById('product-detail');
  if (!container) return;

  container.innerHTML = '<div class="spinner"></div>';

  try {
    currentProduct = await apiRequest(`/products/${id}`);
    document.title = `${currentProduct.name} — NexShop`;
    renderProduct(currentProduct);
  } catch (err) {
    container.innerHTML = `<div class="empty-state">
      <div class="icon">😕</div>
      <h3>Product not found</h3>
      <p>${err.message}</p>
      <a href="/" class="btn btn-primary">Back to Home</a>
    </div>`;
  }
}

function renderProduct(p) {
  const container = document.getElementById('product-detail');
  const inStock = p.stock > 0;

  container.innerHTML = `
    <div class="breadcrumb">
      <a href="/">Home</a>
      <span>›</span>
      <span>${p.category}</span>
      <span>›</span>
      <span>${p.name}</span>
    </div>
    <div class="product-detail-grid">
      <div class="product-detail-img">
        <img src="${p.image_url}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/500x500/16161f/7c3aed?text=${encodeURIComponent(p.name)}'">
      </div>
      <div class="product-detail-info">
        <span style="font-size:0.8rem;font-weight:600;color:var(--accent-light);text-transform:uppercase;letter-spacing:1px">${p.category}</span>
        <h1 style="margin-top:0.5rem">${p.name}</h1>
        <div style="display:flex;align-items:center;gap:0.5rem;margin:0.5rem 0">
          <span style="color:var(--warning);font-size:1.1rem">★★★★★</span>
          <span style="color:var(--text-secondary);font-size:0.9rem">${p.rating} / 5.0</span>
        </div>
        <div class="product-detail-price">${formatPrice(p.price)}</div>
        <p class="product-detail-desc">${p.description}</p>
        <div class="stock-badge ${inStock ? 'in-stock' : 'out-stock'}">
          ${inStock ? '✅ In Stock (' + p.stock + ' left)' : '❌ Out of Stock'}
        </div>
        ${inStock ? `
        <div style="margin-bottom:1.5rem">
          <label class="form-label">Quantity</label>
          <div class="qty-control">
            <button class="qty-btn" id="qty-dec" onclick="changeQty(-1)">−</button>
            <div class="qty-display" id="qty-display">1</div>
            <button class="qty-btn" id="qty-inc" onclick="changeQty(1)">+</button>
          </div>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap">
          <button class="btn btn-primary btn-lg" onclick="handleAddToCart()" style="flex:1">
            🛒 Add to Cart
          </button>
          <button class="btn btn-success btn-lg" onclick="handleBuyNow()" style="flex:1">
            ⚡ Buy Now
          </button>
        </div>
        ` : `<button class="btn btn-ghost btn-lg" disabled>Out of Stock</button>`}
        <hr class="divider" style="margin-top:2rem">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1rem">
          <div style="background:var(--bg-secondary);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border)">
            <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.3rem">FREE DELIVERY</div>
            <div style="font-size:0.88rem;font-weight:600">On orders above ₹999</div>
          </div>
          <div style="background:var(--bg-secondary);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border)">
            <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.3rem">EASY RETURNS</div>
            <div style="font-size:0.88rem;font-weight:600">7-day return policy</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function changeQty(delta) {
  qty = Math.max(1, Math.min(qty + delta, currentProduct.stock));
  document.getElementById('qty-display').textContent = qty;
}

function handleAddToCart() {
  addToCart(currentProduct, qty);
}

function handleBuyNow() {
  addToCart(currentProduct, qty);
  window.location.href = '/cart.html';
}
