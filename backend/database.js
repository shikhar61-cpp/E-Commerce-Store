/**
 * Pure JavaScript JSON File Database
 * No external dependencies — uses Node.js built-in 'fs' module
 * Data is stored in db.json file
 */
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db.json');

// ===== INITIAL DATA =====
const initialData = {
  users: [],
  products: [
    { id: 1, name: 'Wireless Headphones Pro', description: 'Premium noise-cancelling headphones with 30hr battery life and crystal clear audio.', price: 2999, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 15, rating: 4.8 },
    { id: 2, name: 'Smart Watch Series X', description: 'Track fitness, notifications, and more with this sleek smart watch.', price: 4499, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 10, rating: 4.6 },
    { id: 3, name: 'Running Shoes Ultra', description: 'Lightweight and responsive running shoes for peak performance.', price: 3499, category: 'Footwear', image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 20, rating: 4.7 },
    { id: 4, name: 'Leather Backpack', description: 'Premium genuine leather backpack with multiple compartments.', price: 1999, category: 'Bags', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 12, rating: 4.5 },
    { id: 5, name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with tactile switches for gamers.', price: 3299, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400', stock: 8, rating: 4.9 },
    { id: 6, name: 'Sunglasses Premium', description: 'UV400 protection polarized sunglasses with titanium frame.', price: 1499, category: 'Accessories', image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', stock: 25, rating: 4.4 },
    { id: 7, name: 'Yoga Mat Pro', description: 'Extra thick non-slip yoga mat with alignment lines.', price: 899, category: 'Sports', image_url: 'https://images.unsplash.com/photo-1601925228459-de4b0d16b9b0?w=400', stock: 30, rating: 4.6 },
    { id: 8, name: 'Coffee Maker Deluxe', description: 'Programmable coffee maker with built-in grinder and thermal carafe.', price: 5999, category: 'Kitchen', image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', stock: 6, rating: 4.7 },
    { id: 9, name: 'Wireless Earbuds', description: 'True wireless earbuds with active noise cancellation and 8hr playtime.', price: 1799, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400', stock: 18, rating: 4.5 },
    { id: 10, name: 'Denim Jacket', description: 'Classic slim-fit denim jacket, perfect for all seasons.', price: 1299, category: 'Clothing', image_url: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400', stock: 22, rating: 4.3 },
    { id: 11, name: 'Gaming Mouse', description: 'High-precision gaming mouse with 16000 DPI and customizable RGB.', price: 2199, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', stock: 14, rating: 4.8 },
    { id: 12, name: 'Plant Pot Set', description: 'Set of 3 modern ceramic plant pots for home decor.', price: 699, category: 'Home Decor', image_url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400', stock: 35, rating: 4.4 },
  ],
  orders: [],
  order_items: [],
  _counters: { users: 0, orders: 0, order_items: 0 }
};

// ===== LOAD / INIT DB =====
function loadDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
    console.log('✅ Database initialized with sample data!');
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// ===== DB API =====
const db = {
  // Get entire DB
  get() { return loadDB(); },

  // Save entire DB
  save(data) { saveDB(data); },

  // ===== USERS =====
  users: {
    findByEmail(email) {
      const data = loadDB();
      return data.users.find(u => u.email === email) || null;
    },
    findById(id) {
      const data = loadDB();
      return data.users.find(u => u.id === id) || null;
    },
    create(user) {
      const data = loadDB();
      data._counters.users++;
      const newUser = { id: data._counters.users, ...user, created_at: new Date().toISOString() };
      data.users.push(newUser);
      saveDB(data);
      return newUser;
    }
  },

  // ===== PRODUCTS =====
  products: {
    getAll(search, category) {
      const data = loadDB();
      let products = data.products;
      if (search) {
        const q = search.toLowerCase();
        products = products.filter(p =>
          p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
        );
      }
      if (category && category !== 'all') {
        products = products.filter(p => p.category === category);
      }
      return products;
    },
    getById(id) {
      const data = loadDB();
      return data.products.find(p => p.id === parseInt(id)) || null;
    },
    getCategories() {
      const data = loadDB();
      return [...new Set(data.products.map(p => p.category))].sort();
    },
    updateStock(id, quantity) {
      const data = loadDB();
      const product = data.products.find(p => p.id === parseInt(id));
      if (product) {
        product.stock -= quantity;
        saveDB(data);
      }
    }
  },

  // ===== ORDERS =====
  orders: {
    create(userId, totalAmount, items) {
      const data = loadDB();
      data._counters.orders++;
      const orderId = data._counters.orders;
      const order = {
        id: orderId,
        user_id: userId,
        total_amount: totalAmount,
        status: 'confirmed',
        created_at: new Date().toISOString()
      };
      data.orders.push(order);

      // Add order items
      for (const item of items) {
        data._counters.order_items++;
        data.order_items.push({
          id: data._counters.order_items,
          order_id: orderId,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.price
        });
        // Update stock
        const product = data.products.find(p => p.id === item.product_id);
        if (product) product.stock -= item.quantity;
      }

      saveDB(data);
      return order;
    },

    getByUser(userId) {
      const data = loadDB();
      const userOrders = data.orders.filter(o => o.user_id === userId);

      return userOrders.map(order => {
        const items = data.order_items
          .filter(oi => oi.order_id === order.id)
          .map(oi => {
            const product = data.products.find(p => p.id === oi.product_id);
            return `${product ? product.name : 'Unknown'} x${oi.quantity}`;
          });
        return { ...order, items_summary: items.join(' | ') };
      }).reverse();
    },

    getById(orderId, userId) {
      const data = loadDB();
      const order = data.orders.find(o => o.id === parseInt(orderId) && o.user_id === userId);
      if (!order) return null;

      const items = data.order_items
        .filter(oi => oi.order_id === order.id)
        .map(oi => {
          const product = data.products.find(p => p.id === oi.product_id);
          return { ...oi, name: product?.name, image_url: product?.image_url, category: product?.category };
        });

      return { ...order, items };
    }
  }
};

module.exports = db;
