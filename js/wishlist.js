function getWishlist() {
  return JSON.parse(localStorage.getItem('carebox_wishlist') || '[]');
}

function saveWishlist(wishlist) {
  localStorage.setItem('carebox_wishlist', JSON.stringify(wishlist));
  updateBadges();
}

function toggleWishlist(productId) {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(productId);
  const product = getProductById(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`${product ? product.name : 'Product'} removed from wishlist`);
  } else {
    wishlist.push(productId);
    showToast(`${product ? product.name : 'Product'} added to wishlist!`);
  }
  saveWishlist(wishlist);

  document.querySelectorAll(`.product-card-wishlist`).forEach(btn => {
    const card = btn.closest('.product-card');
    if (card && card.dataset.productId === productId) {
      const inWL = wishlist.includes(productId);
      btn.classList.toggle('active', inWL);
      btn.innerHTML = inWL ? '❤️' : '🤍';
    }
  });
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}
