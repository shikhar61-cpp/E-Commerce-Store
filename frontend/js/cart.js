// ===== CART PAGE =====
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});

function renderCart() {
  const container = document.getElementById('cart-items');
  const summaryEl = document.getElementById('cart-summary');
  const emptyEl = document.getElementById('cart-empty');
  const cart = getCart();

  if (cart.length === 0) {
    if (container) container.innerHTML = '';
    if (summaryEl) summaryEl.style.display = 'none';
    if (emptyEl) emptyEl.style.display = 'block';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (summaryEl) summaryEl.style.display = 'block';

  const subtotal = getCartTotal();
  const delivery = subtotal >= 999 ? 0 : 99;
  const total = subtotal + delivery;

  if (container) {
    container.innerHTML = cart.map(item => `
      <div class="cart-item" id="item-${item.id}">
        <img class="cart-item-img" src="${item.image_url}" alt="${item.name}"
          onerror="this.src='https://via.placeholder.com/80x80/16161f/7c3aed?text=IMG'">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-cat">${item.category}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="qty-control" style="margin-top:0.8rem">
            <button class="qty-btn" onclick="updateQty(${item.id}, ${item.quantity - 1})">−</button>
            <div class="qty-display">${item.quantity}</div>
            <button class="qty-btn" onclick="updateQty(${item.id}, ${item.quantity + 1})">+</button>
          </div>
        </div>
        <div class="cart-item-actions" style="text-align:right">
          <div style="font-size:1.1rem;font-weight:800;color:var(--accent-light);margin-bottom:0.8rem">
            ${formatPrice(item.price * item.quantity)}
          </div>
          <button class="btn btn-danger btn-sm" onclick="handleRemove(${item.id})">🗑️ Remove</button>
        </div>
      </div>
    `).join('');
  }

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="cart-summary">
        <h3 style="margin-bottom:1rem;font-size:1.1rem">Order Summary</h3>
        <div class="cart-summary-row">
          <span>Subtotal (${cart.length} items)</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="cart-summary-row">
          <span>Delivery</span>
          <span>${delivery === 0 ? '<span style="color:var(--success)">FREE</span>' : formatPrice(delivery)}</span>
        </div>
        ${delivery > 0 ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-top:-0.3rem">Add ${formatPrice(999 - subtotal)} more for free delivery</div>` : ''}
        <div class="cart-summary-row total">
          <span>Total</span>
          <span>${formatPrice(total)}</span>
        </div>
        <button class="btn btn-primary btn-full btn-lg" style="margin-top:1.5rem" onclick="handleCheckout()">
          🎉 Place Order
        </button>
        <a href="/" class="btn btn-ghost btn-full" style="margin-top:0.7rem">Continue Shopping</a>
      </div>
    `;
  }
}

function updateQty(productId, newQty) {
  if (newQty <= 0) {
    handleRemove(productId);
    return;
  }
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity = newQty;
    saveCart(cart);
  }
  renderCart();
}

function handleRemove(productId) {
  removeFromCart(productId);
  showToast('Item removed from cart', 'info');
  renderCart();
}

async function handleCheckout() {
  if (!isLoggedIn()) {
    showToast('Please login to place your order!', 'error');
    setTimeout(() => window.location.href = '/login.html?redirect=cart', 1200);
    return;
  }

  const cart = getCart();
  const btn = event.target;
  btn.disabled = true;
  btn.textContent = '⏳ Placing Order...';

  try {
    const items = cart.map(i => ({ product_id: i.id, quantity: i.quantity }));
    const result = await apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify({ items })
    });

    // Clear cart
    localStorage.removeItem('cart');
    updateCartBadge();

    showToast(`🎉 Order #${result.order_id} placed! Total: ${formatPrice(result.total_amount)}`, 'success');
    setTimeout(() => window.location.href = '/orders.html', 1500);
  } catch (err) {
    showToast(err.message, 'error');
    btn.disabled = false;
    btn.textContent = '🎉 Place Order';
  }
}
