// ===== ORDERS PAGE =====
document.addEventListener('DOMContentLoaded', async () => {
  if (!isLoggedIn()) {
    window.location.href = '/login.html?redirect=orders';
    return;
  }
  await loadOrders();
});

async function loadOrders() {
  const container = document.getElementById('orders-list');
  if (!container) return;

  container.innerHTML = '<div class="spinner"></div>';

  try {
    const orders = await apiRequest('/orders/my');

    if (orders.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="icon">📦</div>
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here!</p>
          <a href="/" class="btn btn-primary">🛍️ Shop Now</a>
        </div>
      `;
      return;
    }

    container.innerHTML = orders.map(order => `
      <div class="order-card">
        <div class="order-card-header">
          <div>
            <div style="font-weight:700;font-size:1rem">Order #${order.id}</div>
            <div class="order-date">${formatDate(order.created_at)}</div>
          </div>
          <span class="order-status confirmed">✅ ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
        </div>
        <div class="order-items-list">
          📦 ${order.items_summary || 'Items not available'}
        </div>
        <div class="order-total">${formatPrice(order.total_amount)}</div>
      </div>
    `).join('');
  } catch (err) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="icon">⚠️</div>
        <h3>Failed to load orders</h3>
        <p>${err.message}</p>
      </div>
    `;
  }
}
