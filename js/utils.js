function formatPrice(price) {
  return '৳' + price.toLocaleString('en-BD');
}

function getProductImage(product) {
  if (product.images && product.images.main) return product.images.main;
  if (product.image) return product.image;
  return null;
}

function getProductThumbnails(product) {
  if (product.images && product.images.thumbnails) return product.images.thumbnails;
  if (product.image) return [product.image];
  return [];
}

function getDiscountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function getUrlParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

function generateOrderId() {
  return 'CB' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getCartCount() {
  const cart = JSON.parse(localStorage.getItem('carebox_cart') || '[]');
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getWishlistCount() {
  const wishlist = JSON.parse(localStorage.getItem('carebox_wishlist') || '[]');
  return wishlist.length;
}

function updateBadges() {
  document.querySelectorAll('.cart-badge').forEach(el => {
    const count = getCartCount();
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
  document.querySelectorAll('.wishlist-badge').forEach(el => {
    const count = getWishlistCount();
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function calculateDiscount(subtotal, cartItems, isFirstOrder, appliedCoupon) {
  let discount = 0;
  let discountLabel = '';

  if (appliedCoupon) {
    const coupon = COUPONS.find(c => c.code.toUpperCase() === appliedCoupon.toUpperCase());
    if (coupon) {
      if (coupon.type === 'percentage') {
        discount = Math.round(subtotal * coupon.value / 100);
      } else {
        discount = coupon.value;
      }
      discountLabel = coupon.code;
    }
  }

  if (!appliedCoupon && subtotal >= 2500) {
    discount = Math.round(subtotal * 0.10);
    discountLabel = '10% OFF (Amount Discount)';
  } else if (!appliedCoupon && subtotal >= 1000) {
    discount = Math.round(subtotal * 0.05);
    discountLabel = '5% OFF (Amount Discount)';
  }

  if (cartItems.length >= 2 && !appliedCoupon) {
    const bundleDiscount = Math.round(subtotal * 0.05);
    if (bundleDiscount > discount) {
      discount = bundleDiscount;
      discountLabel = '5% OFF (Bundle Deal)';
    }
  }

  if (isFirstOrder && !appliedCoupon) {
    const welcomeDiscount = Math.round(subtotal * 0.10);
    if (welcomeDiscount > discount) {
      discount = welcomeDiscount;
      discountLabel = '10% OFF (Welcome)';
    }
  }

  let shipping = 110;
  let shippingLabel = 'Standard Delivery (All Over Bangladesh)';
  const finalAfterDiscount = subtotal - discount;

  return { discount, discountLabel, shipping, shippingLabel, total: finalAfterDiscount + shipping };
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getProductsByCategory(categoryId) {
  return PRODUCTS.filter(p => p.category === categoryId);
}

function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id);
}

function renderProductCard(product, showCategory = false) {
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const inWishlist = JSON.parse(localStorage.getItem('carebox_wishlist') || '[]').includes(product.id);
  const category = getCategoryById(product.category);
  const mainImg = getProductImage(product);
  const thumbs = getProductThumbnails(product);

  return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-card-image" onclick="window.location.href='product.html?id=${product.id}'">
        ${mainImg ? `<img src="${mainImg}" alt="${product.name}" loading="lazy" style="width:100%;height:100%;object-fit:contain;">` : `<div class="placeholder-img">${product.emoji}</div>`}
        <div class="product-card-badge">
          ${discount > 0 ? `<span class="badge-discount">-${discount}%</span>` : ''}
          ${product.badge ? `<span class="badge-new">${product.badge}</span>` : ''}
        </div>
        <button class="product-card-wishlist ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist('${product.id}')" aria-label="Add to wishlist">
          ${inWishlist ? '❤️' : '🤍'}
        </button>
      </div>
      ${thumbs.length > 1 ? `
      <div class="product-card-thumbs">
        ${thumbs.slice(0, 3).map((src, i) => `
          <span class="product-card-thumb ${i === 0 ? 'active' : ''}" data-src="${src}">
            <img src="${src}" alt="" loading="lazy">
          </span>
        `).join('')}
      </div>` : ''}
      <div class="product-card-body" onclick="window.location.href='product.html?id=${product.id}'">
        ${showCategory && category ? `<span class="product-card-category">${category.name}</span>` : ''}
        <h3 class="product-card-title">${product.name}</h3>
        <p class="product-card-title-bn">${product.nameBn}</p>
        <div class="product-card-rating">
          <span class="stars">${getStars(product.rating)}</span>
          <span>${product.rating} (${product.reviews})</span>
        </div>
        <span class="product-card-stock ${product.stock}">${product.stock === 'in-stock' ? '✓ In Stock' : '✗ Out of Stock'}</span>
        <div class="product-card-price">
          <span class="current">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="old">${formatPrice(product.oldPrice)}</span>` : ''}
        </div>
      </div>
      <div class="product-card-actions">
        <button class="btn btn-outline btn-sm" onclick="addToCart('${product.id}')">Add to Cart</button>
        <button class="btn btn-primary btn-sm" onclick="buyNow('${product.id}')">Buy Now</button>
      </div>
    </div>
  `;
}

function renderCategoryCard(category) {
  const count = getProductsByCategory(category.id).length;
  return `
    <a href="category.html?id=${category.id}" class="category-card">
      <div class="category-card-icon">${category.icon}</div>
      <h4 class="category-card-title">${category.name}</h4>
      <p class="category-card-count">${count} ${count === 1 ? 'product' : 'products'}</p>
    </a>
  `;
}

function renderReviewCard(review) {
  return `
    <div class="review-card">
      <div class="review-card-header">
        <div class="review-avatar">${review.avatar}</div>
        <div class="review-meta">
          <h5>${review.nameEn}</h5>
          <span class="date">${formatDate(review.date)}</span>
        </div>
      </div>
      <div class="review-stars">${getStars(review.rating)}</div>
      <p class="review-text">${review.text}</p>
    </div>
  `;
}

function renderFaqItem(faq, index) {
  return `
    <div class="faq-item" data-index="${index}">
      <button class="faq-question" onclick="toggleFaq(${index})">
        <span>${faq.questionBn} / ${faq.question}</span>
        <span class="arrow">▼</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-content">${faq.answerBn}<br><br>${faq.answer}</div>
      </div>
    </div>
  `;
}

function toggleFaq(index) {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item, i) => {
    if (i === index) {
      item.classList.toggle('active');
    } else {
      item.classList.remove('active');
    }
  });
}
