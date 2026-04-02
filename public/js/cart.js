/* ==============================
   ASHSKY CHEM - Shopping Cart
   ============================== */

const Cart = {
  KEY: 'ashsky_cart',

  getItems() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
    window.dispatchEvent(new Event('cart-updated'));
  },

  add(productId, qty = 1) {
    const items = this.getItems();
    const existing = items.find(i => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ id: productId, qty });
    }
    this.save(items);
  },

  remove(productId) {
    const items = this.getItems().filter(i => i.id !== productId);
    this.save(items);
  },

  updateQty(productId, qty) {
    const items = this.getItems();
    const item = items.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.save(items);
    }
  },

  clear() {
    localStorage.removeItem(this.KEY);
    this.updateBadge();
    window.dispatchEvent(new Event('cart-updated'));
  },

  getCount() {
    if (typeof window !== 'undefined' && window?.PRODUCTS || typeof PRODUCTS !== 'undefined') {
      const db = typeof PRODUCTS !== 'undefined' ? PRODUCTS : window.PRODUCTS;
      return this.getItems().filter(i => db.some((p) => p.id === i.id)).length;
    }
    return this.getItems().length;
  },

  getTotal() {
    const items = this.getItems();
    if (typeof window !== 'undefined' && window?.PRODUCTS || typeof PRODUCTS !== 'undefined') {
      const db = typeof PRODUCTS !== 'undefined' ? PRODUCTS : window.PRODUCTS;
      return items.reduce((sum, item) => {
        const product = db.find((p) => p.id === item.id);
        return sum + (product ? product.price * item.qty : 0);
      }, 0);
    }
    return 0;
  },

  generateCartId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = 'cart_';
    for (let i = 0; i < 24; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
    return id;
  },

  getCartToken() {
    const cartId = this.generateCartId();
    // Simple base64 token (mimics JWT structure)
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = btoa(JSON.stringify({
      cart_id: cartId,
      store_id: "store_ashskychem",
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 2592000,
      aud: "cart"
    }));
    const sig = btoa(cartId).replace(/=/g, '').slice(0, 43);
    return `${header}.${payload}.${sig}`;
  },

  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

// Cart Drawer
function renderCartDrawer() {
  const drawer = document.createElement('div');
  drawer.id = 'cart-drawer';
  drawer.className = 'cart-drawer';
  drawer.innerHTML = `
    <div class="cart-drawer-overlay" onclick="closeCartDrawer()"></div>
    <div class="cart-drawer-panel">
      <div class="cart-drawer-header">
        <h3>Shopping Cart</h3>
        <button onclick="closeCartDrawer()" class="cart-drawer-close">&times;</button>
      </div>
      <div class="cart-drawer-body" id="cart-drawer-body"></div>
      <div class="cart-drawer-footer" id="cart-drawer-footer"></div>
    </div>
  `;
  document.body.appendChild(drawer);
}

function openCartDrawer() {
  document.getElementById('cart-drawer').classList.add('open');
  renderCartItems();
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('open');
}

function renderCartItems() {
  const body = document.getElementById('cart-drawer-body');
  const footer = document.getElementById('cart-drawer-footer');
  let items = Cart.getItems();

  const db = typeof PRODUCTS !== 'undefined' ? PRODUCTS : ((typeof window !== 'undefined' && window.PRODUCTS) ? window.PRODUCTS : []);
  items = items.filter(item => db.some((p) => p.id === item.id));

  if (items.length === 0) {
    body.innerHTML = '<div class="cart-empty"><p>Your cart is empty</p><a href="/store" class="btn btn-primary btn-sm">Browse Products</a></div>';
    footer.innerHTML = '';
    
    // Auto-correct the badge strictly directly since the drawer is physically empty
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
      b.textContent = '0';
      b.style.display = 'none';
    });
    
    return;
  }

  body.innerHTML = items.map(item => {
    const p = db.find(prod => prod.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}">
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <p class="cart-item-price">\u20b9${p.price.toLocaleString('en-IN')}</p>
          <div class="cart-item-qty">
            <button onclick="changeQty('${p.id}', -1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty('${p.id}', 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${p.id}')">&times;</button>
      </div>
    `;
  }).join('');

  footer.innerHTML = `
    <div class="cart-total">
      <span>Subtotal</span>
      <strong>\u20b9${Cart.getTotal().toLocaleString('en-IN')}</strong>
    </div>
    <a href="/checkout?cart_id=${Cart.getCartToken()}" class="btn btn-primary" style="width:100%;justify-content:center;">Checkout</a>
    <button onclick="Cart.clear();renderCartItems();" class="btn btn-outline btn-sm" style="width:100%;justify-content:center;margin-top:8px;">Clear Cart</button>
  `;
}

function addToCart(productId) {
  Cart.add(productId);
  openCartDrawer();
  // Show toast
  showToast('Added to cart!');
}

function removeFromCart(productId) {
  Cart.remove(productId);
  renderCartItems();
}

function changeQty(productId, delta) {
  const items = Cart.getItems();
  const item = items.find(i => i.id === productId);
  if (item) {
    const newQty = item.qty + delta;
    if (newQty <= 0) {
      Cart.remove(productId);
    } else {
      Cart.updateQty(productId, newQty);
    }
    renderCartItems();
  }
}

function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 2000);
}

// Init cart UI on page load
function initCart() {
  if (!document.getElementById('cart-drawer')) {
    renderCartDrawer();
  }
  Cart.updateBadge();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCart);
} else {
  initCart();
}
window.Cart = Cart;
window.openCartDrawer = openCartDrawer;
window.addToCart = addToCart;
