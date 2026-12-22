/**
 * Fish Aquarium Restaurant - Main Application
 * Vanilla ES module, no build step required.
 */

// ============================================
// CONFIG & STATE
// ============================================
const C = window.FISH_AQUARIUM_CONFIG || {};
const WHATSAPP_NUMBER = C.whatsappNumber || '919398770547';
const CART_STORAGE_KEY = 'fish_aquarium_cart_v1';

const categories = ['All', 'Curries', 'Starters', 'Egg', 'Fried Rice', 'Sides'];

const menu = [
  ['Mutton Gongura Curry', 340, 'Curries', 'nonveg'],
  ['Kaju Tomato', 270, 'Curries', 'veg'],
  ['Prawns Fry', 350, 'Starters', 'nonveg'],
  ['Chicken Fry', 250, 'Starters', 'nonveg'],
  ['Mixed Veg', 240, 'Curries', 'veg'],
  ['Mutton Masala Curry', 340, 'Curries', 'nonveg'],
  ['Mushroom Curry', 260, 'Curries', 'veg'],
  ['Kaju Paneer', 270, 'Curries', 'veg'],
  ['Chicken Masala (Boneless)', 270, 'Curries', 'nonveg'],
  ['Kadai Paneer', 270, 'Curries', 'veg'],
  ['Kadai Chicken', 290, 'Curries', 'nonveg'],
  ['Butter Chicken', 290, 'Curries', 'nonveg'],
  ['Methi Chaman', 280, 'Curries', 'veg'],
  ['Prawns Curry', 330, 'Curries', 'nonveg'],
  ['Paneer Butter Masala', 260, 'Curries', 'veg'],
  ['Kadai Mushroom', 270, 'Curries', 'veg'],
  ['Paneer Masala', 250, 'Curries', 'veg'],
  ['Andhra Chicken Curry', 290, 'Curries', 'nonveg'],
  ['Methi Chicken', 290, 'Curries', 'nonveg'],
  ['Baby Corn Curry', 240, 'Curries', 'veg'],
  ['Kadai Veg', 240, 'Curries', 'veg'],
  ['Kadai Prawns', 340, 'Curries', 'nonveg'],
  ['Chicken Masala (Bones)', 240, 'Curries', 'nonveg'],
  ['Kaju Mushroom', 270, 'Curries', 'veg'],
  ['Kadai Mutton Curry', 340, 'Curries', 'nonveg'],
  ['Mutton Rogan Josh', 360, 'Curries', 'nonveg'],
  ['Kaju Chicken Curry', 290, 'Curries', 'nonveg'],
  ['Mushroom 65', 260, 'Starters', 'veg'],
  ['RR Chicken', 299, 'Starters', 'nonveg'],
  ['Chicken Manchuria', 299, 'Starters', 'nonveg'],
  ['Chicken Lollipop', 260, 'Starters', 'nonveg'],
  ['Chicken Schezwan', 299, 'Starters', 'nonveg'],
  ['Paneer 65', 270, 'Starters', 'veg'],
  ['Chicken 555', 299, 'Starters', 'nonveg'],
  ['Mushroom Manchurian', 260, 'Starters', 'veg'],
  ['Chicken Drumsticks', 299, 'Starters', 'nonveg'],
  ['Paneer Majestic', 270, 'Starters', 'veg'],
  ['Ginger Chicken', 299, 'Starters', 'nonveg'],
  ['Ginger Prawns', 350, 'Starters', 'nonveg'],
  ['Prawns Manchuria', 350, 'Starters', 'nonveg'],
  ['Chicken Winglets', 260, 'Starters', 'nonveg'],
  ['Veg Manchurian', 240, 'Starters', 'veg'],
  ['Lemon Chicken', 299, 'Starters', 'nonveg'],
  ['Garlic Prawns', 350, 'Starters', 'nonveg'],
  ['Chilli Paneer', 270, 'Starters', 'veg'],
  ['Pepper Chicken', 299, 'Starters', 'nonveg'],
  ['Prawns 65', 350, 'Starters', 'nonveg'],
  ['Dragon Chicken', 310, 'Starters', 'nonveg'],
  ['Paneer Manchurian', 270, 'Starters', 'veg'],
  ['Chicken 65', 299, 'Starters', 'nonveg'],
  ['Pepper Mushroom', 260, 'Starters', 'veg'],
  ['Chicken Dry Roast (Bones)', 299, 'Starters', 'nonveg'],
  ['Kaju Chicken Dry', 299, 'Starters', 'nonveg'],
  ['Chilli Prawns', 350, 'Starters', 'nonveg'],
  ['Chilli Chicken', 299, 'Starters', 'nonveg'],
  ['Chicken Dry Roast (Boneless)', 310, 'Starters', 'nonveg'],
  ['Pepper Prawns', 350, 'Starters', 'nonveg'],
  ['Garlic Chicken', 299, 'Starters', 'nonveg'],
  ['Egg Curry', 220, 'Egg', 'egg'],
  ['Boiled Eggs', 50, 'Egg', 'egg'],
  ['Egg Manchuria', 230, 'Egg', 'egg'],
  ['Egg 65', 230, 'Egg', 'egg'],
  ['Egg Burji', 200, 'Egg', 'egg'],
  ['Chilli Egg', 230, 'Egg', 'egg'],
  ['Fry Piece Fried Rice', 260, 'Fried Rice', 'nonveg'],
  ['Jeera Rice', 200, 'Fried Rice', 'veg'],
  ['Chicken Fried Rice', 260, 'Fried Rice', 'nonveg'],
  ['Special Mutton Fried Rice', 380, 'Fried Rice', 'nonveg'],
  ['Veg Schezwan Fried Rice', 240, 'Fried Rice', 'veg'],
  ['Veg Mixed Fried Rice', 250, 'Fried Rice', 'veg'],
  ['Kabab Fried Rice', 320, 'Fried Rice', 'nonveg'],
  ['Mixed Fried Rice', 390, 'Fried Rice', 'nonveg'],
  ['Lollipop Chicken Fried Rice', 310, 'Fried Rice', 'nonveg'],
  ['Egg Fried Rice', 230, 'Fried Rice', 'egg'],
  ['Mushroom Fried Rice', 240, 'Fried Rice', 'veg'],
  ['Special Chicken Fried Rice', 290, 'Fried Rice', 'nonveg'],
  ['Paneer Fried Rice', 240, 'Fried Rice', 'veg'],
  ['Kaju Fried Rice', 270, 'Fried Rice', 'veg'],
  ['Special Prawns Fried Rice', 370, 'Fried Rice', 'nonveg'],
  ['Special Veg Fried Rice', 260, 'Fried Rice', 'veg'],
  ['Prawns Fried Rice', 330, 'Fried Rice', 'nonveg'],
  ['Veg Fried Rice', 200, 'Fried Rice', 'veg'],
  ['Green Salad', 60, 'Sides', 'veg'],
  ['Water Bottle', 20, 'Sides', 'other']
].map((x, i) => ({ id: i + 1, name: x[0], price: x[1], category: x[2], type: x[3] }));

let activeCategory = 'All';
let cart = {};

// ============================================
// DOM ELEMENTS (cached)
// ============================================
const grid = document.getElementById('menuGrid');
const catsContainer = document.getElementById('categories');
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const cartItemsEl = document.getElementById('cartItems');
const cartFab = document.getElementById('cartFab');
const overlay = document.getElementById('overlay');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCart');
const sendOrderBtn = document.getElementById('sendOrder');
const toast = document.getElementById('toast');
const mobileMenuBtn = document.getElementById('mobileMenu');
const mainNav = document.getElementById('mainNav');
const yearEl = document.getElementById('year');
const headerWhatsApp = document.getElementById('headerWhatsApp');
const phoneDisplay = document.getElementById('phoneDisplay');
const whatsappLink = document.getElementById('whatsappLink');
const mapsLink = document.getElementById('mapsLink');
const directionsLink = document.getElementById('directionsLink');

// ============================================
// UTILITIES
// ============================================
function formatPrice(n) {
  return `${C.currencySymbol || '₹'}${n}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1500);
}

function saveCart() {
  if (C.enableCartPersistence) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }
}

function loadCart() {
  if (C.enableCartPersistence) {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) cart = JSON.parse(stored);
    } catch (_) { /* ignore */ }
  }
}

// ============================================
// CATEGORY TABS (event delegation)
// ============================================
function renderCategories() {
  catsContainer.innerHTML = categories.map(c =>
    `<button class="category-btn ${c === activeCategory ? 'active' : ''}" data-category="${c}" role="tab" aria-selected="${c === activeCategory}">${c}</button>`
  ).join('');
}

catsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.category-btn');
  if (!btn) return;
  activeCategory = btn.dataset.category;
  renderCategories();
  renderMenu();
});

// ============================================
// MENU RENDERING
// ============================================
function getDishDescription(category) {
  const desc = {
    Curries: 'A flavourful curry, made to enjoy.',
    Starters: 'A tempting start to your meal.',
    'Fried Rice': 'A satisfying rice favourite.',
    Egg: 'A classic egg favourite.',
    Sides: 'A simple side for your meal.'
  };
  return desc[category] || 'A delicious choice.';
}

function getDietaryLabel(type) {
  const labels = { veg: 'VEG', nonveg: 'NON-VEG', egg: 'EGG', other: '' };
  return labels[type] || '';
}

function getDietaryClass(type) {
  return type === 'veg' ? 'veg' : type === 'nonveg' ? 'nonveg' : type === 'egg' ? 'egg' : '';
}

function renderMenu() {
  const q = searchInput.value.trim().toLowerCase();
  const list = menu.filter(m =>
    (activeCategory === 'All' || m.category === activeCategory) &&
    m.name.toLowerCase().includes(q)
  );

  resultCount.textContent = `SHOWING ${list.length} OF ${menu.length} DISHES`;
  emptyState.hidden = list.length !== 0;

  grid.innerHTML = list.map(m => `
    <article class="dish-card" role="listitem">
      <div class="dish-top">
        <div>
          <h3>${m.name}</h3>
          <p>${getDishDescription(m.category)}</p>
        </div>
        <span class="food-tag ${getDietaryClass(m.type)}">${getDietaryLabel(m.type)}</span>
      </div>
      <div class="dish-bottom">
        <span class="price">${formatPrice(m.price)}</span>
        <button class="add-btn" data-add="${m.id}" aria-label="Add ${m.name} to order">+ ADD</button>
      </div>
    </article>
  `).join('');

  // Bind add buttons (delegation would be better but list re-renders on filter)
  grid.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.add);
      cart[id] = (cart[id] || 0) + 1;
      saveCart();
      updateCart();
      showToast('Added to your order');
    });
  });
}

// ============================================
// CART
// ============================================
function updateCart() {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  cartCountEl.textContent = count;

  const rows = menu.filter(m => cart[m.id]);
  const total = rows.reduce((s, m) => s + m.price * cart[m.id], 0);
  cartTotalEl.textContent = formatPrice(total);

  if (rows.length) {
    cartItemsEl.innerHTML = rows.map(m => `
      <div class="cart-row">
        <div>
          <strong>${m.name}</strong>
          <small>${formatPrice(m.price)} each · ${formatPrice(m.price * cart[m.id])}</small>
        </div>
        <div class="cart-controls">
          <button data-dec="${m.id}" aria-label="Decrease ${m.name}">−</button>
          <b>${cart[m.id]}</b>
          <button data-inc="${m.id}" aria-label="Increase ${m.name}">+</button>
        </div>
      </div>
    `).join('');

    cartItemsEl.querySelectorAll('[data-dec]').forEach(btn => {
      btn.onclick = () => {
        const id = +btn.dataset.dec;
        cart[id]--;
        if (cart[id] <= 0) delete cart[id];
        saveCart();
        updateCart();
      };
    });
    cartItemsEl.querySelectorAll('[data-inc]').forEach(btn => {
      btn.onclick = () => {
        const id = +btn.dataset.inc;
        cart[id]++;
        saveCart();
        updateCart();
      };
    });
  } else {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <span>＋</span>
        <h3>Your cart is waiting.</h3>
        <p>Add a few favourites from our menu to get started.</p>
      </div>
    `;
  }
}

function openCart() {
  overlay.classList.add('open');
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  overlay.classList.remove('open');
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

cartFab.onclick = openCart;
closeCartBtn.onclick = closeCart;
overlay.onclick = closeCart;

// ============================================
// WHATSAPP ORDER
// ============================================
sendOrderBtn.onclick = () => {
  const rows = menu.filter(m => cart[m.id]);
  if (!rows.length) {
    showToast('Add at least one dish first');
    return;
  }
  const total = rows.reduce((s, m) => s + m.price * cart[m.id], 0);
  const lines = rows.map((m, i) => `${i + 1}. ${m.name} x ${cart[m.id]} = ${formatPrice(m.price * cart[m.id])}`).join('\n');
  const message = `Hello ${C.name}!\n\nI would like to enquire about this parcel order:\n\n${lines}\n\nEstimated total: ${formatPrice(total)}\n\nPlease confirm the availability of these items and the final amount. Thank you!`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
};

// ============================================
// MOBILE NAV
// ============================================
mobileMenuBtn.onclick = () => {
  const isOpen = mainNav.classList.toggle('show');
  mobileMenuBtn.setAttribute('aria-expanded', isOpen);
  mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
};

mainNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mainNav.classList.remove('show');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.setAttribute('aria-label', 'Open navigation');
  });
});

// ============================================
// SEARCH
// ============================================
searchInput.addEventListener('input', renderMenu);

// ============================================
// INJECT CONFIG VALUES INTO DOM
// ============================================
function injectConfig() {
  // Header WhatsApp link
  headerWhatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  // Phone display
  phoneDisplay.textContent = C.phoneDisplay || '+91 93987 70547';
  // WhatsApp link in visit section
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  // Maps links
  const mapsUrl = C.googleMapsUrl || 'https://maps.app.goo.gl/e9yVX2kM4XXW34u78';
  mapsLink.href = mapsUrl;
  directionsLink.href = mapsUrl;
  // Year
  yearEl.textContent = new Date().getFullYear();
}

// ============================================
// JSON-LD STRUCTURED DATA
// ============================================
function injectJsonLd() {
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: C.name || 'Fish Aquarium Restaurant',
    description: 'Andhra-inspired restaurant serving curries, starters, fried rice, and egg dishes. Parcel orders via WhatsApp.',
    url: window.location.origin,
    telephone: C.phoneDisplay || '+91 93987 70547',
    address: {
      '@type': 'PostalAddress',
      streetAddress: C.address || 'Nagu World',
      addressLocality: '',
      addressRegion: '',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 0,   // TODO: replace with actual coordinates
      longitude: 0
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '11:00',
        closes: '23:00'
      }
    ],
    servesCuisine: ['Andhra', 'Indian', 'Seafood', 'North Indian'],
    priceRange: '₹₹',
    hasMenu: {
      '@type': 'Menu',
      hasMenuSection: categories.filter(c => c !== 'All').map(cat => ({
        '@type': 'MenuSection',
        name: cat,
        description: `${cat} at ${C.name}`
      }))
    },
    paymentAccepted: 'Cash, UPI, Card',
    currenciesAccepted: 'INR'
  };
  document.getElementById('jsonld').textContent = JSON.stringify(jsonld, null, 2);
}

// ============================================
// LOADER CONTROL
// ============================================
function initLoader() {
  const loader = document.getElementById('aquarium-loader');
  if (!loader) return;
  // Keep visible briefly for brand impression
  setTimeout(() => {
    loader.classList.add('loader-hidden');
    setTimeout(() => loader.remove(), 1100);
  }, 2500);
}

// ============================================
// INIT
// ============================================
loadCart();
injectConfig();
injectJsonLd();
renderCategories();
renderMenu();
updateCart();
initLoader();

// ============================================
// OPTIONAL: ANALYTICS HOOKS
// ============================================
function track(eventName, data = {}) {
  if (!C.enableAnalytics) return;
  // Replace with Plausible/Umami/GA event call
  // plausible(eventName, { props: data });
  console.log('[analytics]', eventName, data);
}

// Expose for inline handlers if needed
window.track = track;