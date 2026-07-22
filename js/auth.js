function getUsers() {
  return JSON.parse(localStorage.getItem('carebox_users') || '[]');
}

function saveUsers(users) {
  localStorage.setItem('carebox_users', JSON.stringify(users));
}

function getCurrentUser() {
  const userId = localStorage.getItem('carebox_current_user');
  if (!userId) return null;
  const users = getUsers();
  return users.find(u => u.id === userId) || null;
}

function isLoggedIn() {
  return getCurrentUser() !== null;
}

function register(name, email, phone, password) {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Email already registered' };
  }
  const user = {
    id: 'USR' + Date.now(),
    name,
    email,
    phone,
    password,
    carePoints: 0,
    orders: [],
    createdAt: new Date().toISOString(),
    isFirstOrder: true
  };
  users.push(user);
  saveUsers(users);
  localStorage.setItem('carebox_current_user', user.id);
  return { success: true, user };
}

function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }
  localStorage.setItem('carebox_current_user', user.id);
  return { success: true, user };
}

function logout() {
  localStorage.removeItem('carebox_current_user');
  window.location.href = 'index.html';
}

function updateUser(updates) {
  const user = getCurrentUser();
  if (!user) return;
  const users = getUsers();
  const index = users.findIndex(u => u.id === user.id);
  if (index > -1) {
    Object.assign(users[index], updates);
    saveUsers(users);
  }
}

function placeOrder(orderData) {
  const user = getCurrentUser();
  const cart = getCart();
  if (cart.length === 0) return { success: false, message: 'Cart is empty' };

  const items = cart.map(item => {
    const product = getProductById(item.id);
    return { ...item, name: product.name, nameBn: product.nameBn, price: product.price, emoji: product.emoji };
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const { discount, discountLabel, shipping, shippingLabel, total } = calculateDiscount(
    subtotal, cart, user ? user.isFirstOrder : false, orderData.coupon || null
  );

  const order = {
    id: generateOrderId(),
    items,
    subtotal,
    discount,
    discountLabel,
    shipping,
    shippingLabel,
    total,
    coupon: orderData.coupon || null,
    shippingInfo: orderData.shipping,
    paymentMethod: orderData.payment,
    status: 'confirmed',
    statusHistory: [
      { status: 'confirmed', date: new Date().toISOString(), label: 'Order Confirmed', labelBn: 'অর্ডার নিশ্চিত' },
      { status: 'processing', date: null, label: 'Processing', labelBn: 'প্রক্রিয়াকরণ' },
      { status: 'shipped', date: null, label: 'Shipped', labelBn: 'পাঠানো হয়েছে' },
      { status: 'delivered', date: null, label: 'Delivered', labelBn: 'ডেলিভারি সম্পন্ন' }
    ],
    createdAt: new Date().toISOString()
  };

  const users = getUsers();
  const userIndex = users.findIndex(u => u && u.id === (user ? user.id : ''));
  if (userIndex > -1) {
    users[userIndex].orders.push(order.id);
    users[userIndex].carePoints += Math.floor(total / 100);
    if (users[userIndex].isFirstOrder) users[userIndex].isFirstOrder = false;
    saveUsers(users);
  }

  const allOrders = JSON.parse(localStorage.getItem('carebox_orders') || '[]');
  allOrders.push(order);
  localStorage.setItem('carebox_orders', JSON.stringify(allOrders));

  localStorage.removeItem('carebox_cart');
  localStorage.removeItem('carebox_coupon');
  updateBadges();

  return { success: true, order };
}

function getOrder(orderId) {
  const allOrders = JSON.parse(localStorage.getItem('carebox_orders') || '[]');
  return allOrders.find(o => o.id === orderId);
}

function getUserOrders() {
  const user = getCurrentUser();
  if (!user) return [];
  const allOrders = JSON.parse(localStorage.getItem('carebox_orders') || '[]');
  return allOrders.filter(o => user.orders.includes(o.id)).reverse();
}
