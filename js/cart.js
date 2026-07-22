function getCart() {
  return JSON.parse(localStorage.getItem('carebox_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('carebox_cart', JSON.stringify(cart));
  updateBadges();
}

function addToCart(productId, qty = 1) {
  const product = getProductById(productId);
  if (!product) return;
  if (product.stock === 'out-of-stock') {
    showToast('This product is out of stock', 'error');
    return;
  }
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty: qty });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  if (typeof renderCartPage === 'function') renderCartPage();
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    item.qty = qty;
    saveCart(cart);
    if (typeof renderCartPage === 'function') renderCartPage();
  }
}

function clearCart() {
  saveCart([]);
  if (typeof renderCartPage === 'function') renderCartPage();
}

function buyNow(productId) {
  addToCart(productId);
  window.location.href = 'checkout.html';
}

function getCartSubtotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function renderCartPage() {
  const cartContainer = document.getElementById('cart-items');
  const summaryContainer = document.getElementById('cart-summary');
  if (!cartContainer) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-state">
        <div class="icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p class="text-bn">আপনার কার্ট খালি</p>
        <a href="shop.html" class="btn btn-primary">Shop Now</a>
      </div>`;
    if (summaryContainer) summaryContainer.innerHTML = '';
    return;
  }

  let html = '';
  cart.forEach(item => {
    const product = getProductById(item.id);
    if (!product) return;
    const discount = getDiscountPercent(product.price, product.oldPrice);
    html += `
      <div class="cart-item" style="display:flex;gap:16px;padding:16px;background:var(--bg-white);border-radius:var(--radius-md);border:1px solid var(--border-light);margin-bottom:10px;">
        <div style="width:80px;height:80px;min-width:80px;background:var(--bg);border-radius:var(--radius);display:flex;align-items:center;justify-content:center;font-size:32px;overflow:hidden;">${getProductImage(product) ? `<img src="${getProductImage(product)}" alt="${product.name}" style="width:100%;height:100%;object-fit:contain;">` : product.emoji}</div>
        <div style="flex:1;">
          <h4 style="font-size:14px;font-weight:600;margin-bottom:2px;">${product.name}</h4>
          <p style="font-size:12px;color:var(--text-muted);font-family:var(--font-bn);margin-bottom:4px;">${product.nameBn}</p>
          <div style="font-size:14px;font-weight:700;color:var(--primary);">${formatPrice(product.price)}</div>
          <div style="display:flex;align-items:center;gap:12px;margin-top:8px;">
            <div style="display:flex;align-items:center;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;">
              <button onclick="updateCartQty('${item.id}', ${item.qty - 1})" style="width:32px;height:32px;border:none;background:var(--bg);cursor:pointer;font-size:16px;">−</button>
              <span style="width:40px;text-align:center;font-size:14px;font-weight:600;">${item.qty}</span>
              <button onclick="updateCartQty('${item.id}', ${item.qty + 1})" style="width:32px;height:32px;border:none;background:var(--bg);cursor:pointer;font-size:16px;">+</button>
            </div>
            <button onclick="removeFromCart('${item.id}')" style="border:none;background:none;color:var(--danger);font-size:12px;cursor:pointer;font-weight:600;">Remove</button>
          </div>
        </div>
        <div style="text-align:right;font-weight:700;color:var(--text);white-space:nowrap;">
          ${formatPrice(product.price * item.qty)}
        </div>
      </div>`;
  });

  cartContainer.innerHTML = html;

  if (summaryContainer) {
    const subtotal = getCartSubtotal();
    const { discount, discountLabel, shipping, shippingLabel, total } = calculateDiscount(subtotal, cart, false, null);
    summaryContainer.innerHTML = `
      <div style="background:var(--bg-white);border-radius:var(--radius-md);padding:20px;border:1px solid var(--border-light);">
        <h3 style="font-size:16px;margin-bottom:16px;">Order Summary</h3>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;">
          <span>Subtotal (${cart.length} items)</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        ${discount > 0 ? `
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;color:var(--success);">
          <span>Discount (${discountLabel})</span>
          <span>-${formatPrice(discount)}</span>
        </div>` : ''}
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;">
          <span>Shipping</span>
          <span>${shipping === 0 ? '<span style="color:var(--success)">FREE</span>' : formatPrice(shipping)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding-top:12px;border-top:1px solid var(--border);margin-top:8px;font-size:16px;font-weight:700;">
          <span>Total</span>
          <span style="color:var(--primary);">${formatPrice(total)}</span>
        </div>
        <div style="margin-top:16px;">
          <div style="display:flex;gap:8px;margin-bottom:12px;">
            <input type="text" id="coupon-input" placeholder="Enter coupon code" style="flex:1;padding:8px 12px;font-size:13px;">
            <button onclick="applyCoupon()" class="btn btn-outline btn-sm">Apply</button>
          </div>
          <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
        </div>
      </div>`;
  }
}

function applyCoupon() {
  const input = document.getElementById('coupon-input');
  if (!input) return;
  const code = input.value.trim();
  if (!code) {
    showToast('Please enter a coupon code', 'warning');
    return;
  }
  const coupon = COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
  if (!coupon) {
    showToast('Invalid coupon code', 'error');
    return;
  }
  if (coupon.minOrder > 0) {
    const subtotal = getCartSubtotal();
    if (subtotal < coupon.minOrder) {
      showToast(`Minimum order ${formatPrice(coupon.minOrder)} required`, 'error');
      return;
    }
  }
  localStorage.setItem('carebox_coupon', code.toUpperCase());
  showToast(`Coupon "${code}" applied successfully!`);
  renderCartPage();
}
