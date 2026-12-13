const CART_KEY = "vna_cart";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(item) {
  const cart = getCart();
  const key = `${item.type}_${item.id}_${item.fareClass || "standard"}`;
  const existing = cart.find((c) => c.cartKey === key);
  if (existing) {
    existing.quantity += item.quantity || 1;
  } else {
    cart.push({ ...item, cartKey: key, quantity: item.quantity || 1 });
  }
  saveCart(cart);
}

function removeFromCart(cartKey) {
  const cart = getCart().filter((c) => c.cartKey !== cartKey);
  saveCart(cart);
}

function updateCartQuantity(cartKey, delta) {
  const cart = getCart();
  const item = cart.find((c) => c.cartKey === cartKey);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(cartKey);
  } else {
    saveCart(cart);
  }
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-badge");
  const totalQty = getCart().reduce((sum, item) => sum + (item.quantity || 1), 0);
  badges.forEach((badge) => {
    badge.textContent = totalQty;
  });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("vi-VN").format(amount) + " ₫";
}

function getDeparturePeriod(timeStr) {
  const hour = parseInt(timeStr.split(":")[0], 10);
  if (hour >= 0 && hour < 6) return "early_morning";
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  return "evening";
}

function showToast(title, desc) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <div class="toast-title">✓ ${title}</div>
    <div class="toast-desc">${desc}</div>
    <div class="toast-actions">
      <a href="cart.html" class="btn-primary">Xem Giỏ Hàng</a>
      <button type="button" class="btn-outline" onclick="this.closest('.toast').remove()">Đóng</button>
    </div>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 4000);
}

function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("navLinks");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  initMobileMenu();
});
