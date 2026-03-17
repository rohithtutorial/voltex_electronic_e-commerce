// ===== PRODUCTS DATA =====
const products = [
  // Smartphones
  { id:1,  name:"iPhone 16 Pro Max",      cat:"Smartphone",  price:134900, original:149900, emoji:"📱", rating:4.9, reviews:2341, badge:"hot",  desc:"A18 Pro chip, titanium design, 48MP camera system, 6.9-inch Super Retina XDR display with ProMotion.", specs:{Display:"6.9\" OLED",Chip:"A18 Pro",Camera:"48+48+12MP",Battery:"4685mAh",Storage:"256GB–1TB"} },
  { id:2,  name:"Samsung Galaxy S25 Ultra",cat:"Smartphone",  price:129999, original:144999, emoji:"📱", rating:4.8, reviews:1876, badge:"new",  desc:"Galaxy AI, S Pen included, 200MP camera, Snapdragon 8 Elite, 6.9-inch QHD+ Dynamic AMOLED.", specs:{Display:"6.9\" QHD+ AMOLED",Chip:"Snapdragon 8 Elite",Camera:"200+10+50+12MP",Battery:"5000mAh",Storage:"256GB–1TB"} },
  { id:3,  name:"OnePlus 13",              cat:"Smartphone",  price:69999,  original:74999,  emoji:"📱", rating:4.7, reviews:934,  badge:"sale", desc:"Snapdragon 8 Elite, Hasselblad camera tuning, 50MP triple camera, 100W SuperVOOC charging.", specs:{Display:"6.82\" LTPO AMOLED",Chip:"Snapdragon 8 Elite",Camera:"50+50+50MP",Battery:"6000mAh",Storage:"256GB–1TB"} },
  { id:4,  name:"Google Pixel 9 Pro",      cat:"Smartphone",  price:109999, original:119999, emoji:"📱", rating:4.7, reviews:621,  badge:"new",  desc:"Google Tensor G4, best-in-class AI photography, 50MP camera, 7 years OS updates.", specs:{Display:"6.3\" LTPO OLED",Chip:"Tensor G4",Camera:"50+48+48MP",Battery:"4700mAh",Storage:"128GB–1TB"} },

  // Laptops
  { id:5,  name:"MacBook Air M3 15\"",     cat:"Laptop",      price:134900, original:149900, emoji:"💻", rating:4.9, reviews:1204, badge:"hot",  desc:"Apple M3 chip, 15.3-inch Liquid Retina display, up to 18hr battery, fanless design, 8–24GB RAM.", specs:{Display:"15.3\" Retina",Chip:"Apple M3",RAM:"8–24GB",Storage:"256GB–2TB SSD",Battery:"18 hrs"} },
  { id:6,  name:"Dell XPS 15 OLED",        cat:"Laptop",      price:159990, original:179990, emoji:"💻", rating:4.7, reviews:567,  badge:"sale", desc:"Core Ultra 9, 15.6\" 3.5K OLED touchscreen, RTX 4070, stunning visuals for creators.", specs:{Display:"15.6\" 3.5K OLED",CPU:"Intel Core Ultra 9",GPU:"RTX 4070",RAM:"32GB",Storage:"1TB SSD"} },
  { id:7,  name:"ASUS ROG Zephyrus G16",   cat:"Laptop",      price:189990, original:209990, emoji:"💻", rating:4.8, reviews:398,  badge:"new",  desc:"AMD Ryzen AI 9, RTX 4090, 16\" 2560×1600 240Hz OLED display. Ultimate gaming laptop.", specs:{Display:"16\" OLED 240Hz",CPU:"Ryzen AI 9",GPU:"RTX 4090",RAM:"32GB",Storage:"2TB SSD"} },

  // Audio
  { id:8,  name:"Sony WH-1000XM5",         cat:"Audio",       price:29990,  original:34990,  emoji:"🎧", rating:4.9, reviews:4512, badge:"top",  desc:"Industry-leading noise cancellation, 30hr battery, multipoint connect, ultra-comfortable design.", specs:{Type:"Over-Ear",ANC:"Yes",Battery:"30 hrs",Codec:"LDAC, AAC",Connect:"Bluetooth 5.2"} },
  { id:9,  name:"Apple AirPods Pro 2",      cat:"Audio",       price:24900,  original:26900,  emoji:"🎧", rating:4.8, reviews:3201, badge:"hot",  desc:"Adaptive Audio, Transparency mode, personalized Spatial Audio, H2 chip, USB-C charging.", specs:{Type:"In-Ear",ANC:"Adaptive",Battery:"6+30 hrs",Chip:"H2",Connect:"Bluetooth 5.3"} },
  { id:10, name:"Bose QuietComfort Ultra",  cat:"Audio",       price:32900,  original:37900,  emoji:"🎧", rating:4.7, reviews:1123, badge:"sale", desc:"World-class noise cancellation, Immersive Audio with head tracking, 24hr battery.", specs:{Type:"Over-Ear",ANC:"World-class",Battery:"24 hrs",Codec:"aptX Adaptive",Connect:"Bluetooth 5.3"} },
  { id:11, name:"JBL Flip 7",               cat:"Audio",       price:12999,  original:14999,  emoji:"🔊", rating:4.6, reviews:876,  badge:"new",  desc:"360° sound, IP68 waterproof, 12hr battery, PartyBoost to pair with multiple speakers.", specs:{Type:"Portable Speaker",IPX:"IP68",Battery:"12 hrs",Power:"30W",Connect:"Bluetooth 5.3"} },

  // Tablets
  { id:12, name:"iPad Pro M4 11\"",         cat:"Tablet",      price:99900,  original:109900, emoji:"📲", rating:4.9, reviews:987,  badge:"new",  desc:"Apple M4 chip, Ultra Retina XDR OLED, thinnest Apple product ever, Apple Pencil Pro support.", specs:{Display:"11\" OLED",Chip:"Apple M4",RAM:"8–16GB",Storage:"256GB–2TB",Connectivity:"Wi-Fi 6E"} },
  { id:13, name:"Samsung Galaxy Tab S10+",  cat:"Tablet",      price:84999,  original:94999,  emoji:"📲", rating:4.7, reviews:543,  badge:"sale", desc:"Dynamic AMOLED 2X, Snapdragon 8 Gen 3, DeX mode, S Pen included.", specs:{Display:"12.4\" AMOLED",Chip:"Snapdragon 8 Gen 3",RAM:"12GB",Storage:"256–512GB",Battery:"10090mAh"} },

  // Smartwatches
  { id:14, name:"Apple Watch Ultra 2",      cat:"Smartwatch",  price:89900,  original:99900,  emoji:"⌚", rating:4.8, reviews:1456, badge:"hot",  desc:"Titanium case, 49mm display, 60hr battery, precision dual-frequency GPS, siren up to 86dB.", specs:{Case:"49mm Titanium",Display:"Always-On LTPO OLED",GPS:"L1 + L5",Battery:"60 hrs",WR:"100m"} },
  { id:15, name:"Samsung Galaxy Watch 7",   cat:"Smartwatch",  price:29999,  original:34999,  emoji:"⌚", rating:4.6, reviews:678,  badge:"new",  desc:"Advanced health sensors, BioActive sensor, 40hr battery, Galaxy AI health insights.", specs:{Case:"40/44mm",Display:"Super AMOLED",Health:"BioActive Sensor",Battery:"40 hrs",OS:"Wear OS 5"} },
  { id:16, name:"Garmin Fenix 8",           cat:"Smartwatch",  price:79900,  original:89900,  emoji:"⌚", rating:4.7, reviews:432,  badge:"sale", desc:"Premium multisport GPS watch, sapphire lens, solar charging, 29-day battery, built-in flashlight.", specs:{Case:"51mm Steel",Display:"AMOLED",GPS:"Multi-band",Battery:"29 days",WR:"100m"} },

  // Accessories
  { id:17, name:"Anker 200W GaN Charger",   cat:"Accessories", price:4999,   original:6999,   emoji:"🔌", rating:4.7, reviews:2341, badge:"sale", desc:"200W total output, 4 ports (2×USB-C + 2×USB-A), charges laptop + phone + tablet simultaneously.", specs:{Output:"200W",Ports:"2×USB-C + 2×USB-A",Protocol:"PD 3.1, QC 4+",Size:"Compact",Compat:"Universal"} },
  { id:18, name:"Samsung 65W USB-C Hub",    cat:"Accessories", price:3499,   original:4499,   emoji:"🔗", rating:4.5, reviews:876,  badge:"new",  desc:"7-in-1 hub: HDMI 4K, 3×USB-A, SD card, 65W passthrough charging.", specs:{Ports:"7-in-1",HDMI:"4K@60Hz",USB:"3×USB-A 3.0",Card:"SD/microSD",PD:"65W"} },
  { id:19, name:"MagSafe Duo Charger",      cat:"Accessories", price:11900,  original:13900,  emoji:"🔋", rating:4.6, reviews:543,  badge:null,   desc:"Charges iPhone with MagSafe and Apple Watch simultaneously. Folds flat for travel.", specs:{Compatible:"iPhone 12+",Watch:"Apple Watch",Fold:"Yes",Speed:"15W MagSafe",Cable:"USB-C"} },
  { id:20, name:"Logitech MX Master 3S",    cat:"Accessories", price:9995,   original:11995,  emoji:"🖱️", rating:4.8, reviews:1234, badge:"top",  desc:"Ultra-fast MagSpeed scroll, 8K DPI tracking, multi-device, Logi Bolt + Bluetooth, silent clicks.", specs:{DPI:"200–8000",Scroll:"MagSpeed",Battery:"70 days",Connect:"Bolt + BT",OS:"Win/Mac/Linux"} },
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('voltex_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('voltex_wish') || '[]');
let activeFilter = 'All';
let activeSort = 'default';
let searchQuery = '';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  });
});

// ===== SEARCH =====
function handleSearch() {
  const val = document.getElementById('searchInput').value;
  searchQuery = val.trim().toLowerCase();
  document.getElementById('searchClear').classList.toggle('visible', val.length > 0);
  renderProducts();
  if (searchQuery) {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }
}

function handleMobileSearch() {
  const val = document.getElementById('mobileSearchInput').value;
  searchQuery = val.trim().toLowerCase();
  renderProducts();
  if (searchQuery) {
    toggleMobileMenu();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  searchQuery = '';
  document.getElementById('searchClear').classList.remove('visible');
  renderProducts();
}

// ===== FILTER & SORT =====
function filterCat(cat) {
  activeFilter = cat;
  document.querySelectorAll('.ftab').forEach(t => {
    t.classList.toggle('active', t.dataset.cat === cat);
  });
  renderProducts();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function sortProducts(val) {
  activeSort = val;
  renderProducts();
}

// ===== GET FILTERED LIST =====
function getList() {
  let list = [...products];
  if (activeFilter !== 'All') list = list.filter(p => p.cat === activeFilter);
  if (searchQuery) list = list.filter(p =>
    p.name.toLowerCase().includes(searchQuery) ||
    p.cat.toLowerCase().includes(searchQuery) ||
    p.desc.toLowerCase().includes(searchQuery)
  );
  if (activeSort === 'price-low') list.sort((a,b) => a.price - b.price);
  else if (activeSort === 'price-high') list.sort((a,b) => b.price - a.price);
  else if (activeSort === 'rating') list.sort((a,b) => b.rating - a.rating);
  return list;
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const list = getList();
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('resultCount');

  const label = searchQuery ? `Results for "${searchQuery}"` : activeFilter === 'All' ? 'All products' : activeFilter;
  countEl.textContent = `${list.length} ${label}`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results"><span>🔍</span><p>No products found${searchQuery ? ` for "<strong>${searchQuery}</strong>"` : ''}.<br/>Try a different search or category.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((p, i) => {
    const disc = p.original ? Math.round((1 - p.price/p.original)*100) : 0;
    const isWished = wishlist.includes(p.id);
    return `
    <div class="product-card" onclick="openModal(${p.id})" style="animation-delay:${i * 0.05}s">
      <div class="product-img-wrap">
        ${p.badge ? `<span class="p-badge ${p.badge}">${p.badge === 'top' ? 'Top Rated' : p.badge}</span>` : ''}
        <button class="p-wish ${isWished ? 'wished' : ''}" onclick="event.stopPropagation(); toggleWish(${p.id})">♥</button>
        <span>${p.emoji}</span>
      </div>
      <div class="product-info">
        <p class="p-cat">${p.cat}</p>
        <h3 class="p-name">${p.name}</h3>
        <p class="p-rating">${stars(p.rating)} <span>${p.rating} (${p.reviews.toLocaleString()})</span></p>
        <div class="p-price-row">
          <div class="p-price">
            ${p.original ? `<span class="old">₹${p.original.toLocaleString('en-IN')}</span>` : ''}
            ₹${p.price.toLocaleString('en-IN')}
            ${disc ? `<span class="disc">${disc}% off</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function stars(r) {
  return '★'.repeat(Math.floor(r)) + (r%1>=0.5?'½':'');
}

// ===== MODAL =====
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const disc = p.original ? Math.round((1 - p.price/p.original)*100) : 0;
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-grid">
      <div class="modal-img-wrap">${p.emoji}</div>
      <div class="modal-info">
        <p class="modal-cat">${p.cat}</p>
        <h2 class="modal-name">${p.name}</h2>
        <p class="modal-rating">${stars(p.rating)} ${p.rating} · ${p.reviews.toLocaleString()} reviews</p>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-specs">
          ${Object.entries(p.specs).map(([k,v]) => `
            <div class="modal-spec-row"><span>${k}</span><span>${v}</span></div>
          `).join('')}
        </div>
        <div class="modal-price-row">
          ${p.original ? `<span class="modal-old">₹${p.original.toLocaleString('en-IN')}</span>` : ''}
          <span class="modal-price">₹${p.price.toLocaleString('en-IN')}</span>
          ${disc ? `<span class="modal-disc"> ${disc}% off</span>` : ''}
        </div>
        <div class="modal-actions">
          <button class="btn-primary" onclick="addToCart(${p.id}); closeModal()">Add to Cart</button>
          <button class="btn-outline-sm" style="margin:0;width:auto;padding:0.6rem 1.1rem;display:inline-block" onclick="closeModal()">Close</button>
        </div>
      </div>
    </div>`;
  document.getElementById('modal').classList.add('open');
  document.getElementById('modalBg').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.getElementById('modalBg').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== WISHLIST =====
function toggleWish(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
  } else {
    wishlist.push(id);
    toast('Added to wishlist ♥');
  }
  localStorage.setItem('voltex_wish', JSON.stringify(wishlist));
  renderProducts();
}

// ===== CART =====
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++;
  else cart.push({ id: p.id, name: p.name, price: p.price, emoji: p.emoji, qty: 1 });
  saveCart();
  updateCartUI();
  toast(p.name + ' added to cart ✓');
}

function updateQty(id, d) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function removeItem(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('voltex_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s,c) => s+c.qty, 0);
  const badge = document.getElementById('cartBadge');
  const countEl = document.getElementById('cartCount');

  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
  countEl.textContent = total > 0 ? `(${total})` : '';

  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');

  if (cart.length === 0) {
    body.innerHTML = '<div class="cart-empty">🛒<br/>Your cart is empty</div>';
    foot.style.display = 'none';
    return;
  }

  body.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="ci-img">${c.emoji}</div>
      <div class="ci-info">
        <p class="ci-name">${c.name}</p>
        <p class="ci-price">₹${(c.price * c.qty).toLocaleString('en-IN')}</p>
        <div class="ci-qty">
          <button class="qbtn" onclick="updateQty(${c.id}, -1)">−</button>
          <span>${c.qty}</span>
          <button class="qbtn" onclick="updateQty(${c.id}, 1)">+</button>
        </div>
      </div>
      <button class="ci-del" onclick="removeItem(${c.id})">✕</button>
    </div>`).join('');

  const grand = cart.reduce((s,c) => s + c.price*c.qty, 0);
  document.getElementById('cartTotal').textContent = '₹' + grand.toLocaleString('en-IN');
  foot.style.display = 'block';
}

function checkout() {
  toast('🎉 Order placed! Thank you for shopping with VOLTEX.');
  cart = [];
  saveCart();
  updateCartUI();
  toggleCart();
}

// ===== CART SIDEBAR =====
function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('open');
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ===== TOAST =====
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2800);
}