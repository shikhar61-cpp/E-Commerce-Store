// ===== API HELPER =====
const API_BASE = 'http://localhost:5000/api';

async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ===== CART FUNCTIONS =====
function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    const total = getCart().reduce((sum, i) => sum + i.quantity, 0);
    badge.textContent = total;
    badge.style.display = total > 0 ? 'inline' : 'none';
  }
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + (i.price * i.quantity), 0);
}

// ===== AUTH HELPERS =====
function getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

function isLoggedIn() {
  return !!localStorage.getItem('token');
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  showToast('Logged out successfully!', 'info');
  setTimeout(() => window.location.href = '/login.html', 800);
}

// ===== FORMAT HELPERS =====
function formatPrice(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '★'.repeat(full);
  if (half) stars += '½';
  return stars;
}

// ===== NAVBAR SETUP =====
function setupNavbar() {
  updateCartBadge();
  const navUser = document.getElementById('nav-user');
  if (!navUser) return;

  const user = getUser();
  if (user) {
    navUser.innerHTML = `
      <div class="dropdown">
        <div class="user-avatar" title="${user.name}">${user.name.charAt(0).toUpperCase()}</div>
        <div class="dropdown-menu">
          <div style="padding:0.5rem 0.8rem;font-size:0.8rem;color:var(--text-muted)">${user.name}</div>
          <hr class="dropdown-divider">
          <a href="/orders.html" class="dropdown-item">📦 My Orders</a>
          <button class="dropdown-item danger" onclick="logout()">🚪 Logout</button>
        </div>
      </div>
    `;
  } else {
    navUser.innerHTML = `
      <a href="/login.html" class="btn btn-outline btn-sm">Login</a>
      <a href="/register.html" class="btn btn-primary btn-sm">Sign Up</a>
    `;
  }
}

// Initialize navbar on every page
document.addEventListener('DOMContentLoaded', setupNavbar);
