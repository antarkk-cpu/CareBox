document.addEventListener('DOMContentLoaded', function() {
  initHeader();
  initMobileMenu();
  initBottomNav();
  updateBadges();
  initSearch();
});

function initHeader() {
  const offerBar = document.querySelector('.offer-bar');
  const header = document.querySelector('.header');
  if (!offerBar) {
    if (header) header.style.top = '0';
    document.body.classList.add('no-offer-bar');
  }
}

function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const closeBtn = document.querySelector('.mobile-menu-close');

  if (!hamburger || !menu) return;

  function openMenu() {
    menu.classList.add('open');
    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menu.classList.remove('open');
    overlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);

  menu.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

function initBottomNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      item.classList.add('active');
    }
  });
}

function initSearch() {
  const searchInputs = document.querySelectorAll('.search-input');
  searchInputs.forEach(input => {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        const q = this.value.trim();
        if (q) {
          window.location.href = `search.html?q=${encodeURIComponent(q)}`;
        }
      }
    });
  });
}

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.header-nav a, .mobile-menu nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}

function renderOfferBar() {
  return `
    <div class="offer-bar" role="banner" aria-label="Current offers">
      <div class="offer-bar-track">
        <span class="offer-bar-item">
          <span class="offer-bar-icon">🎉</span>
          <span class="offer-bar-text-en">First Order 10% OFF</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">প্রথম অর্ডারে ১০% ছাড়</span>
        </span>
        <span class="offer-bar-item">
          <span class="offer-bar-icon">🚚</span>
          <span class="offer-bar-text-en">Delivery ৳110 All Over BD</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">সারা বাংলাদেশে ডেলিভারি ৳১১০</span>
        </span>
        <span class="offer-bar-item">
          <span class="offer-bar-icon">📦</span>
          <span class="offer-bar-text-en">Delivery Within 1-3 Days</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">১-৩ দিনের মধ্যে ডেলিভারি</span>
        </span>
        <span class="offer-bar-item">
          <span class="offer-bar-icon">⭐</span>
          <span class="offer-bar-text-en">Earn CarePoints</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">কেয়ারপয়েন্ট আয় করুন</span>
        </span>
        <span class="offer-bar-item">
          <span class="offer-bar-icon">🎉</span>
          <span class="offer-bar-text-en">First Order 10% OFF</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">প্রথম অর্ডারে ১০% ছাড়</span>
        </span>
        <span class="offer-bar-item">
          <span class="offer-bar-icon">🚚</span>
          <span class="offer-bar-text-en">Delivery ৳110 All Over BD</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">সারা বাংলাদেশে ডেলিভারি ৳১১০</span>
        </span>
        <span class="offer-bar-item">
          <span class="offer-bar-icon">📦</span>
          <span class="offer-bar-text-en">Delivery Within 1-3 Days</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">১-৩ দিনের মধ্যে ডেলিভারি</span>
        </span>
        <span class="offer-bar-item">
          <span class="offer-bar-icon">⭐</span>
          <span class="offer-bar-text-en">Earn CarePoints</span>
          <span class="offer-bar-sep">|</span>
          <span class="offer-bar-text-bn">কেয়ারপয়েন্ট আয় করুন</span>
        </span>
      </div>
    </div>`;
}

function renderHeader() {
  const user = getCurrentUser ? getCurrentUser() : null;
  const cartCount = getCartCount ? getCartCount() : 0;
  const wishlistCount = getWishlistCount ? getWishlistCount() : 0;

  return `
    <header class="header" role="banner">
      <div class="container">
        <a href="index.html" class="header-logo">
          <img src="assets/logo.png" alt="CareBox Logo" loading="lazy">
          <div class="logo-text">CareBox<small>Unbox Your Wellness</small></div>
        </a>
        <nav class="header-nav" aria-label="Main navigation">
          <a href="index.html">Home</a>
          <a href="shop.html">Shop</a>
          <a href="categories.html">Categories</a>
          <a href="offers.html">Offers</a>
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
        </nav>
        <div class="header-actions">
          <button class="header-action-btn" onclick="window.location.href='search.html'" aria-label="Search">
            🔍
          </button>
          <button class="header-action-btn" onclick="window.location.href='account.html?tab=wishlist'" aria-label="Wishlist">
            ❤️
            <span class="badge wishlist-badge" style="display:${wishlistCount > 0 ? 'flex' : 'none'}">${wishlistCount}</span>
          </button>
          <button class="header-action-btn" onclick="window.location.href='cart.html'" aria-label="Cart">
            🛒
            <span class="badge cart-badge" style="display:${cartCount > 0 ? 'flex' : 'none'}">${cartCount}</span>
          </button>
          <button class="header-action-btn" onclick="window.location.href='account.html'" aria-label="Account">
            ${user ? '👤' : '👤'}
          </button>
          <button class="hamburger" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>`;
}

function renderMobileMenu() {
  return `
    <div class="mobile-menu-overlay"></div>
    <aside class="mobile-menu" aria-label="Mobile navigation">
      <div class="mobile-menu-header">
        <span style="font-weight:700;color:var(--primary);font-size:18px;">CareBox</span>
        <button class="mobile-menu-close" aria-label="Close menu">✕</button>
      </div>
      <nav>
        <a href="index.html">🏠 Home</a>
        <a href="shop.html">🛍️ Shop</a>
        <a href="categories.html">📂 Categories</a>
        <a href="offers.html">🏷️ Offers</a>
        <a href="about.html">ℹ️ About Us</a>
        <a href="contact.html">📞 Contact</a>
        <a href="account.html">👤 My Account</a>
        <a href="cart.html">🛒 Cart</a>
        <a href="order-tracking.html">📦 Track Order</a>
      </nav>
    </aside>`;
}

function renderBottomNav() {
  const cartCount = getCartCount ? getCartCount() : 0;
  return `
    <nav class="bottom-nav" aria-label="Bottom navigation">
      <div class="bottom-nav-inner">
        <a href="index.html" class="bottom-nav-item">
          <span class="icon">🏠</span>
          <span>Home</span>
        </a>
        <a href="shop.html" class="bottom-nav-item">
          <span class="icon">🛍️</span>
          <span>Shop</span>
        </a>
        <a href="cart.html" class="bottom-nav-item" style="position:relative;">
          <span class="icon">🛒</span>
          <span>Cart</span>
          ${cartCount > 0 ? `<span class="nav-badge">${cartCount}</span>` : ''}
        </a>
        <a href="account.html" class="bottom-nav-item">
          <span class="icon">👤</span>
          <span>Account</span>
        </a>
        <a href="contact.html" class="bottom-nav-item">
          <span class="icon">📞</span>
          <span>Help</span>
        </a>
      </div>
    </nav>`;
}

function renderFloatingButtons() {
  return `
    <div class="floating-buttons">
      <a href="https://wa.me/8801XXXXXXXXX" class="floating-btn whatsapp" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">💬</a>
      <a href="tel:+8801XXXXXXXXX" class="floating-btn call" aria-label="Call us">📞</a>
    </div>`;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
              <img src="assets/logo.png" alt="CareBox" style="height:36px;" loading="lazy">
              <span style="font-size:20px;font-weight:700;color:var(--primary);">CareBox</span>
            </div>
            <p>Your trusted partner in health and wellness. Premium healthcare products delivered to your doorstep.</p>
            <p style="font-family:var(--font-bn);">আপনার স্বাস্থ্য ও সুস্থতার বিশ্বস্ত সঙ্গী। প্রিমিয়াম হেলথকেয়ার পণ্য আপনার দোরগোড়ায়।</p>
            <div class="footer-social">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="YouTube">▶</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="category.html?id=health-monitoring">Health Monitoring</a></li>
              <li><a href="category.html?id=respiratory-care">Respiratory Care</a></li>
              <li><a href="category.html?id=pain-relief">Pain Relief & Support</a></li>
              <li><a href="category.html?id=personal-care">Personal Care</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Policies</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Return Policy</a></li>
              <li><a href="#">Shipping Policy</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>📍 Dhaka, Bangladesh</li>
              <li>📞 +880 1XXXXXXXXX</li>
              <li>✉️ info@carebox.com.bd</li>
              <li>🕐 Sat-Thu: 9AM - 9PM</li>
              <li>🚚 Delivery ৳110 (1-3 Days)</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 CareBox. All Rights Reserved. | Designed with ❤️ for Health</p>
        </div>
      </div>
    </footer>`;
}

function initPage() {
  const offerBarHTML = document.getElementById('offer-bar');
  const headerHTML = document.getElementById('header');
  const mobileMenuHTML = document.getElementById('mobile-menu');
  const bottomNavHTML = document.getElementById('bottom-nav');
  const floatingHTML = document.getElementById('floating-buttons');
  const footerHTML = document.getElementById('footer');

  if (offerBarHTML) offerBarHTML.innerHTML = renderOfferBar();
  if (headerHTML) headerHTML.innerHTML = renderHeader();
  if (mobileMenuHTML) mobileMenuHTML.innerHTML = renderMobileMenu();
  if (bottomNavHTML) bottomNavHTML.innerHTML = renderBottomNav();
  if (floatingHTML) floatingHTML.innerHTML = renderFloatingButtons();
  if (footerHTML) footerHTML.innerHTML = renderFooter();

  setActiveNavLink();
  initHeader();
  initMobileMenu();
  initBottomNav();
  updateBadges();
}
