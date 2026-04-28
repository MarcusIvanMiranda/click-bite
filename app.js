// ===================== STATE =====================
const state = {
  currentScreen: 'splash',
  role: null,          // 'student' | 'employee' | 'staff'
  orderType: null,     // 'dine-in' | 'take-out' | 'pick-up'
  currentCategory: 'rice',
  cart: [],
  paymentMethod: null,
  orderNumber: null,
  staffTab: 'preparing',
  users: [],           // registered users [{role, fullname, username, id}]

  // Staff order lists (simple simulation)
  preparingOrders: [
    { num: '004', items: [{ name: 'Strawberry Cheesecake', qty: 1 }] },
    { num: '005', items: [{ name: 'Pork Menudo with Rice', qty: 1 }, { name: 'Iced Tea', qty: 1 }] },
    { num: '006', items: [{ name: 'Churros', qty: 2 }] },
    { num: '007', items: [{ name: 'Free Soup', qty: 1 }] },
  ],
  readyOrders: [
    { num: '001', items: [{ name: 'Siopao', qty: 2 }, { name: 'Fresh Buko Juice', qty: 2 }] },
    { num: '002', items: [{ name: 'Kare-Kare with Rice', qty: 1 }, { name: 'Iced Tea', qty: 1 }] },
    { num: '003', items: [{ name: 'Mango Sago', qty: 1 }] },
  ],
  claimOrders: [],
  doneOrders: [],

  auditOrders: [
    { date: '01/13/26 9:10am', num: '001', items: ['Iced Tea', 'Burger', 'Cheesecake'] },
    { date: '01/13/2026 9:16am', num: '002', items: ['Iced Tea', 'Burger', 'Cheesecake'] },
    { date: '01/13/2026 9:17', num: '003', items: ['Pastil', 'Buko Juice', 'Halo-Halo'] },
    { date: '01/13/2026 9:50am', num: '004', items: ['Menudo', 'Water'] },
    { date: '01/14/2026 12:30nn', num: '001', items: ['Tocilog', 'Water', 'Free Soup'] },
    { date: '01/14/2026 1:00pm', num: '002', items: ['Lumpiang Gulay', 'Takoyaki', 'Cheesecake', 'Milktea'] },
  ],
  auditPayments: [
    { date: '01/13/2026', entries: [{ num: '001', amount: 120, method: 'G-CASH' }, { num: '002', amount: 120, method: 'G-CASH' }, { num: '003', amount: 95, method: 'Cash' }, { num: '004', amount: 165, method: 'G-CASH' }] },
    { date: '01/14/2026', entries: [{ num: '001', amount: 65, method: 'Cash' }, { num: '002', amount: 165, method: 'G-CASH' }] },
  ],
};

let nextOrderNum = 8;

// ===================== MENU DATA =====================
const menuData = {
  rice: [
    { id: 'r1', name: 'Chopsuey', price: 50, emoji: '🥘' },
    { id: 'r2', name: 'Adobong Manok', price: 50, emoji: '🍗' },
    { id: 'r3', name: 'Kare-Kare', price: 50, emoji: '🍛' },
    { id: 'r4', name: 'Pork Menudo with Rice', price: 50, emoji: '🥩' },
    { id: 'r5', name: 'Tocilog', price: 55, emoji: '🍳' },
    { id: 'r6', name: 'Pastil', price: 40, emoji: '🍱' },
  ],
  drinks: [
    { id: 'd1', name: 'Gulaman', price: 20, emoji: '🥤' },
    { id: 'd2', name: 'Milk Tea', price: 30, emoji: '🧋' },
    { id: 'd3', name: 'Orange Juice', price: 20, emoji: '🍊' },
    { id: 'd4', name: 'Iced Tea', price: 20, emoji: '🍵' },
    { id: 'd5', name: 'Fresh Buko Juice', price: 25, emoji: '🥥' },
    { id: 'd6', name: 'Mango Sago', price: 35, emoji: '🥭' },
  ],
  snacks: [
    { id: 's1', name: 'Chicken Empanada', price: 35, emoji: '🥐' },
    { id: 's2', name: 'French Fries', price: 25, emoji: '🍟' },
    { id: 's3', name: 'Bananaque', price: 20, emoji: '🍌' },
    { id: 's4', name: 'Siopao', price: 25, emoji: '🫓' },
    { id: 's5', name: 'Lumpiang Gulay', price: 15, emoji: '🥬' },
  ],
  desserts: [
    { id: 'de1', name: 'Banana Bread', price: 25, emoji: '🍞' },
    { id: 'de2', name: 'Cereal Bar', price: 30, emoji: '🫙' },
    { id: 'de3', name: 'Cookies', price: 30, emoji: '🍪' },
    { id: 'de4', name: 'Churros', price: 35, emoji: '🥨' },
    { id: 'de5', name: 'Strawberry Cheesecake', price: 45, emoji: '🍰' },
    { id: 'de6', name: 'Halo-Halo', price: 40, emoji: '🍧' },
  ],
};

// ===================== SCREEN NAVIGATION =====================
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + name);
  if (el) el.classList.add('active');
  state.currentScreen = name;

  // Run screen-specific init
  if (name === 'menu') renderMenu();
  if (name === 'cart') renderCart();
  if (name === 'checkout') renderCheckout();
  if (name === 'order-number') renderOrderNumber();
  if (name === 'staff-orders') renderStaffOrders();
  if (name === 'order-board') renderOrderBoard();
  if (name === 'order-status') renderOrderStatus();
  if (name === 'audit-orders') renderAuditOrders();
  if (name === 'audit-payment') renderAuditPayments();
}

// ===================== SPLASH =====================
window.addEventListener('DOMContentLoaded', () => {
  showScreen('splash');
  setTimeout(() => showScreen('auth'), 2000);
});

// ===================== AUTH BUTTONS =====================
document.getElementById('btn-login').addEventListener('click', () => showScreen('login'));
document.getElementById('btn-signup').addEventListener('click', () => showScreen('signup'));

// ===================== LOGIN =====================
let loginRole = null;

document.querySelectorAll('#screen-login .role-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#screen-login .role-chip').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    loginRole = btn.dataset.role;
  });
});

document.getElementById('btn-login-back').addEventListener('click', () => showScreen('auth'));

document.getElementById('btn-login-done').addEventListener('click', () => {
  const username = document.getElementById('login-username').value.trim();
  const idnum = document.getElementById('login-id').value.trim();
  const errEl = document.getElementById('login-error');

  if (!loginRole) { errEl.textContent = 'Please select a role.'; return; }
  if (!username || !idnum) { errEl.textContent = 'Please fill in all fields.'; return; }

  errEl.textContent = '';

  if (loginRole === 'staff') {
    state.role = 'staff';
    state.staffTab = 'done';
    showScreen('staff-orders');
    return;
  }

  // Simple credential check (any username/id works if registered, or just let them in)
  const found = state.users.find(u => u.username === username && u.id === idnum && u.role === loginRole);
  // For demo: if no users registered, accept any input
  state.role = loginRole;
  showScreen('order-type');
});

// ===================== SIGNUP =====================
let signupRole = null;

document.querySelectorAll('#screen-signup .role-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#screen-signup .role-chip').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    signupRole = btn.dataset.role;
  });
});

document.getElementById('btn-signup-back').addEventListener('click', () => showScreen('auth'));

document.getElementById('btn-signup-done').addEventListener('click', () => {
  const fullname = document.getElementById('signup-fullname').value.trim();
  const username = document.getElementById('signup-username').value.trim();
  const idnum = document.getElementById('signup-id').value.trim();
  const errEl = document.getElementById('signup-error');

  if (!signupRole) { errEl.textContent = 'Please select a role.'; return; }
  if (!fullname || !username || !idnum) { errEl.textContent = 'Please fill in all fields.'; return; }

  errEl.textContent = '';
  state.users.push({ role: signupRole, fullname, username, id: idnum });
  alert('Account created! Please log in.');
  showScreen('login');
});

// ===================== ORDER TYPE =====================
document.querySelectorAll('.order-type-btn, .order-type-center').forEach(btn => {
  btn.addEventListener('click', () => {
    state.orderType = btn.dataset.type;
    showScreen('category');
  });
});

document.getElementById('btn-ordertype-back').addEventListener('click', () => showScreen('auth'));

// ===================== CATEGORY =====================
document.querySelectorAll('.category-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.currentCategory = btn.dataset.cat;
    showScreen('menu');
  });
});

document.getElementById('btn-category-back').addEventListener('click', () => showScreen('order-type'));

// ===================== MENU =====================
function renderMenu() {
  const items = menuData[state.currentCategory] || [];

  // Sidebar items
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.toggle('active', item.dataset.cat === state.currentCategory);
    item.onclick = () => {
      state.currentCategory = item.dataset.cat;
      renderMenu();
    };
  });

  // Category title
  document.getElementById('menu-cat-title').textContent = state.currentCategory.replace('rice', 'RICE MEAL').toUpperCase();

  // Items list
  const container = document.getElementById('menu-items-list');
  container.innerHTML = '';

  items.forEach(item => {
    const cartItem = state.cart.find(c => c.id === item.id);
    const qty = cartItem ? cartItem.qty : 0;

    const div = document.createElement('div');
    div.className = 'menu-item';
    div.innerHTML = `
      <div class="menu-item-emoji">${item.emoji}</div>
      <div class="menu-item-name">${item.name}</div>
      <div class="menu-item-price">₱${item.price}</div>
      <div class="qty-control">
        <button class="qty-btn minus" data-id="${item.id}">−</button>
        <span class="qty-num" id="qty-${item.id}">${qty}</span>
        <button class="qty-btn plus" data-id="${item.id}">+</button>
      </div>
    `;
    container.appendChild(div);
  });

  // Event delegation
  container.querySelectorAll('.qty-btn.minus').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, -1));
  });
  container.querySelectorAll('.qty-btn.plus').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, 1));
  });

  updateCartBadge();
}

function changeQty(id, delta) {
  // Find item across all categories
  let item = null;
  for (const cat of Object.values(menuData)) {
    item = cat.find(i => i.id === id);
    if (item) break;
  }
  if (!item) return;

  let cartItem = state.cart.find(c => c.id === id);
  if (!cartItem) {
    if (delta < 0) return;
    cartItem = { ...item, qty: 0 };
    state.cart.push(cartItem);
  }

  cartItem.qty = Math.max(0, cartItem.qty + delta);
  if (cartItem.qty === 0) {
    state.cart = state.cart.filter(c => c.id !== id);
  }

  const qtyEl = document.getElementById('qty-' + id);
  if (qtyEl) qtyEl.textContent = cartItem.qty;
  updateCartBadge();
}

function updateCartBadge() {
  const total = state.cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

document.getElementById('btn-view-cart').addEventListener('click', () => showScreen('cart'));
document.getElementById('btn-menu-done').addEventListener('click', () => showScreen('category'));

// ===================== CART =====================
function renderCart() {
  const container = document.getElementById('cart-items');
  container.innerHTML = '';

  if (state.cart.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:#999;padding:40px;font-weight:700;">Your cart is empty.</p>';
    document.getElementById('cart-total-amount').textContent = '₱0';
    return;
  }

  state.cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span class="cart-item-name">${item.name}</span>
      <span class="cart-item-price">₱${item.price * item.qty}</span>
      <div class="cart-qty-control">
        <button class="cart-qty-btn" data-id="${item.id}" data-delta="-1">−</button>
        <span style="font-weight:800;min-width:24px;text-align:center;">${item.qty}</span>
        <button class="cart-qty-btn" data-id="${item.id}" data-delta="1">+</button>
      </div>
    `;
    container.appendChild(div);
  });

  container.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQty(btn.dataset.id, parseInt(btn.dataset.delta));
      renderCart();
    });
  });

  const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cart-total-amount').textContent = '₱' + total;
}

document.getElementById('btn-cart-back').addEventListener('click', () => showScreen('menu'));
document.getElementById('btn-cart-checkout').addEventListener('click', () => {
  if (state.cart.length === 0) { alert('Add items first!'); return; }
  showScreen('checkout');
});

// ===================== CHECKOUT =====================
function renderCheckout() {
  const container = document.getElementById('checkout-items');
  container.innerHTML = '';

  state.cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'checkout-item';
    row.innerHTML = `<span>${item.name}${item.qty > 1 ? ' x' + item.qty : ''}</span><span>₱${item.price * item.qty}</span>`;
    container.appendChild(row);
  });

  const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('checkout-total-amount').textContent = '₱' + total;
}

document.getElementById('btn-checkout-back').addEventListener('click', () => showScreen('cart'));
document.getElementById('btn-checkout-proceed').addEventListener('click', () => showScreen('payment'));

// ===================== PAYMENT =====================
document.querySelectorAll('.payment-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.payment-radio').forEach(r => r.classList.remove('selected'));
    const radio = opt.querySelector('.payment-radio');
    radio.classList.add('selected');
    state.paymentMethod = opt.dataset.method;
  });
});

document.getElementById('btn-payment-back').addEventListener('click', () => showScreen('checkout'));
document.getElementById('btn-payment-proceed').addEventListener('click', () => {
  if (!state.paymentMethod) { alert('Please select a payment method.'); return; }
  if (state.paymentMethod === 'gcash') {
    showScreen('gcash');
  } else {
    placeOrder();
  }
});

document.getElementById('btn-gcash-back').addEventListener('click', () => showScreen('payment'));
document.getElementById('btn-gcash-next').addEventListener('click', () => placeOrder());

// ===================== PLACE ORDER =====================
function placeOrder() {
  const num = String(nextOrderNum++).padStart(3, '0');
  state.orderNumber = num;

  // Add to preparing orders (staff side)
  const newOrder = {
    num,
    items: state.cart.map(c => ({ name: c.name, qty: c.qty }))
  };
  state.preparingOrders.push(newOrder);

  // Add to audit
  const now = new Date();
  const dateStr = `${now.getMonth()+1}/${now.getDate()}/${now.getFullYear()}`;
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  state.auditOrders.push({
    date: `${dateStr} ${timeStr}`,
    num,
    items: state.cart.map(c => c.name)
  });
  const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
  const todayEntry = state.auditPayments.find(e => e.date === dateStr);
  if (todayEntry) {
    todayEntry.entries.push({ num, amount: total, method: state.paymentMethod === 'gcash' ? 'G-CASH' : 'Cash' });
  } else {
    state.auditPayments.push({ date: dateStr, entries: [{ num, amount: total, method: state.paymentMethod === 'gcash' ? 'G-CASH' : 'Cash' }] });
  }

  state.cart = [];
  state.paymentMethod = null;
  document.querySelectorAll('.payment-radio').forEach(r => r.classList.remove('selected'));

  showScreen('order-number');
}

// ===================== ORDER NUMBER =====================
function renderOrderNumber() {
  document.getElementById('order-num-display').textContent = state.orderNumber;
}

document.getElementById('btn-order-num-done').addEventListener('click', () => showScreen('thankyou'));

// ===================== THANK YOU =====================
document.getElementById('btn-thankyou-done').addEventListener('click', () => {
  showScreen('order-status');
});

// ===================== ORDER STATUS (Customer view) =====================
function renderOrderStatus() {
  const prepEl = document.getElementById('status-preparing');
  const readyEl = document.getElementById('status-ready');

  prepEl.innerHTML = '';
  readyEl.innerHTML = '';

  state.preparingOrders.forEach(o => {
    const span = document.createElement('span');
    span.className = 'order-num-badge';
    span.textContent = o.num;
    prepEl.appendChild(span);
  });

  state.readyOrders.forEach(o => {
    const span = document.createElement('span');
    span.className = 'order-num-badge ready';
    span.textContent = o.num;
    readyEl.appendChild(span);
  });
}

document.getElementById('btn-status-claim').addEventListener('click', () => {
  if (state.orderNumber) {
    alert(`Order ${state.orderNumber} marked as claimed!`);
    // Move from ready to done if present
    const idx = state.readyOrders.findIndex(o => o.num === state.orderNumber);
    if (idx >= 0) {
      state.doneOrders.push(state.readyOrders.splice(idx, 1)[0]);
    }
    state.orderNumber = null;
    showScreen('auth');
  } else {
    showScreen('auth');
  }
});

// ===================== STAFF SCREENS =====================
document.getElementById('btn-staff-audit').addEventListener('click', () => {
  renderAuditOrders();
  showScreen('audit-orders');
});
document.getElementById('btn-staff-board').addEventListener('click', () => {
  renderOrderBoard();
  showScreen('order-board');
});
document.getElementById('btn-staff-done').addEventListener('click', () => showScreen('auth'));

// Board
document.getElementById('btn-board-back').addEventListener('click', () => showScreen('staff-orders'));
document.getElementById('btn-board-claim').addEventListener('click', () => {
  // Move first ready order to done
  if (state.readyOrders.length > 0) {
    const o = state.readyOrders.shift();
    state.doneOrders.push(o);
    renderOrderBoard();
    renderStaffOrders();
  } else {
    alert('No ready orders to claim.');
  }
});

// Audit navigation
document.getElementById('btn-audit-orders-next').addEventListener('click', () => {
  renderAuditPayments();
  showScreen('audit-payment');
});
document.getElementById('btn-audit-payment-done').addEventListener('click', () => showScreen('staff-orders'));

// Staff order tab switching
document.querySelectorAll('.staff-tab-btn').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.staff-tab-btn').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    state.staffTab = tab.dataset.tab;
    renderStaffOrders();
  });
});

function renderStaffOrders() {
  state.staffTab = state.staffTab || 'done';

  // Sync active tab button
  document.querySelectorAll('.staff-tab-btn').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === state.staffTab);
  });

  // Update label
  const labels = { done: 'Done Orders', claim: 'To Claim', ready: 'Ready Orders', preparing: 'Preparing Orders' };
  document.getElementById('staff-active-tab-label').textContent = labels[state.staffTab] || '';

  const container = document.getElementById('staff-order-list');
  container.innerHTML = '';

  let orders = [];
  if (state.staffTab === 'preparing') orders = state.preparingOrders;
  else if (state.staffTab === 'ready') orders = state.readyOrders;
  else if (state.staffTab === 'claim') orders = state.claimOrders;
  else if (state.staffTab === 'done') orders = state.doneOrders;

  if (orders.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:#999;padding:32px 0;font-weight:700;font-style:italic;">No orders here.</p>';
    return;
  }

  const showCheck = (state.staffTab === 'done' || state.staffTab === 'claim' || state.staffTab === 'ready');

  orders.forEach(order => {
    const div = document.createElement('div');
    div.className = 'staff-order-row';

    const checkIcon = showCheck
      ? `<span class="staff-check-icon">✅</span>`
      : `<span class="staff-no-icon"></span>`;

    const itemLines = order.items.map(i =>
      `<div class="staff-order-item-line"><span>${i.name}</span><span class="staff-order-item-qty">x${i.qty}</span></div>`
    ).join('');

    div.innerHTML = `
      ${checkIcon}
      <span class="staff-order-num">${order.num}</span>
      <div class="staff-order-items">${itemLines}</div>
    `;

    // Tap to move to next stage
    div.style.cursor = 'pointer';
    div.addEventListener('click', () => {
      if (state.staffTab === 'preparing') {
        state.preparingOrders = state.preparingOrders.filter(o => o.num !== order.num);
        state.readyOrders.push(order);
        alert(`Order ${order.num} moved to Ready!`);
      } else if (state.staffTab === 'ready') {
        state.readyOrders = state.readyOrders.filter(o => o.num !== order.num);
        state.claimOrders.push(order);
        alert(`Order ${order.num} moved to To Claim!`);
      } else if (state.staffTab === 'claim') {
        state.claimOrders = state.claimOrders.filter(o => o.num !== order.num);
        state.doneOrders.push(order);
        alert(`Order ${order.num} marked Done!`);
      }
      renderStaffOrders();
      renderOrderBoard();
    });

    container.appendChild(div);
  });
}

function renderOrderBoard() {
  const prepEl = document.getElementById('board-preparing');
  const readyEl = document.getElementById('board-ready');
  prepEl.innerHTML = '';
  readyEl.innerHTML = '';

  state.preparingOrders.forEach(o => {
    const div = document.createElement('div');
    div.className = 'board-num';
    div.textContent = o.num;
    prepEl.appendChild(div);
  });

  state.readyOrders.forEach(o => {
    const div = document.createElement('div');
    div.className = 'board-num ready';
    div.textContent = o.num;
    readyEl.appendChild(div);
  });
}

function renderAuditOrders() {
  const container = document.getElementById('audit-orders');
  container.innerHTML = '';
  state.auditOrders.forEach(entry => {
    const card = document.createElement('div');
    card.className = 'audit-card';
    card.innerHTML = `
      <div class="audit-card-date">${entry.date}</div>
      <div class="audit-card-content"><strong>${entry.num}:</strong><br>${entry.items.join('<br>')}</div>
    `;
    container.appendChild(card);
  });
}

function renderAuditPayments() {
  const container = document.getElementById('audit-payments');
  container.innerHTML = '';
  state.auditPayments.forEach(day => {
    const label = document.createElement('div');
    label.className = 'audit-pay-date-label';
    label.textContent = day.date;
    container.appendChild(label);

    const grid = document.createElement('div');
    grid.className = 'audit-pay-grid';
    day.entries.forEach(e => {
      const card = document.createElement('div');
      card.className = 'audit-pay-card';
      card.innerHTML = `<strong>${e.num}:</strong><br>${e.amount}<br>${e.method}`;
      grid.appendChild(card);
    });
    container.appendChild(grid);
  });
}

// ===================== ORDER STATUS (customer) =====================
function renderOrderStatus() {
  const prepEl = document.getElementById('status-preparing');
  const readyEl = document.getElementById('status-ready');
  if (!prepEl || !readyEl) return;
  prepEl.innerHTML = '';
  readyEl.innerHTML = '';

  state.preparingOrders.forEach(o => {
    const span = document.createElement('span');
    span.className = 'order-num-badge';
    span.textContent = o.num;
    prepEl.appendChild(span);
  });

  state.readyOrders.forEach(o => {
    const span = document.createElement('span');
    span.className = 'order-num-badge ready';
    span.textContent = o.num;
    readyEl.appendChild(span);
  });
}

document.getElementById('btn-status-claim').addEventListener('click', () => {
  if (state.orderNumber) {
    const idx = state.readyOrders.findIndex(o => o.num === state.orderNumber);
    if (idx >= 0) {
      state.doneOrders.push(state.readyOrders.splice(idx, 1)[0]);
    }
    state.orderNumber = null;
  }
  showScreen('auth');
});

// ===================== QR MENU =====================
// (accessible from category screen)