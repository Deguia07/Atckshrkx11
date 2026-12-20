/* ==========================
   DOM ELEMENTS
========================== */
const themeBtn = document.getElementById("themeBtn");
const cartBtn = document.getElementById("cartBtn");
const addToCartBtn = document.getElementById("addToCartBtn");
const addToCartBtn2 = document.getElementById("addToCartBtn2");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const checkoutBtn = document.getElementById("checkoutBtn");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.querySelector(".cart-items-container");
const statusPopup = document.getElementById("statusPopup");
const statusIcon = document.getElementById("statusIcon");
const statusTitle = document.getElementById("statusTitle");
const statusText = document.getElementById("statusText");

const body = document.body;
const images = document.querySelectorAll(".theme-img");
const productNames = document.querySelectorAll(".product-name");

const PRICE = 79.99;
const MAX_QUANTITY = 200;
let cartItems = [];
let darkMode = true;

/* ==========================
   THEME TOGGLE
========================== */
themeBtn?.addEventListener("click", () => {
  darkMode = !darkMode;
  body.classList.toggle("light", !darkMode);
  themeBtn.textContent = darkMode ? "⏾" : "☀︎";
  updateThemeImages();
  updateProductNames();
  applySectionShades();
});

function updateThemeImages() {
  images.forEach(img => {
    if (img.dataset.dark && img.dataset.light) {
      img.src = darkMode ? img.dataset.dark : img.dataset.light;
    }
  });
}

function updateProductNames() {
  productNames.forEach(name => {
    if (name.dataset.dark && name.dataset.light) {
      name.textContent = darkMode ? name.dataset.dark : name.dataset.light;
    }
  });
}

/* ==========================
   CART MODAL
========================== */
cartBtn?.addEventListener("click", () => {
  cartModal.classList.add("active");
  renderCartItems();
});

closeCart?.addEventListener("click", () => {
  cartModal.classList.remove("active");
});

cartModal?.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.classList.remove("active");
  }
});

/* ==========================
   UPDATE CART DISPLAY
========================== */
function updateCartCount() {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCount) cartCount.textContent = totalItems;
}

function getCartTotal() {
  return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getTotalQuantity() {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

/* ==========================
   ADD TO CART - PRODUCT 1 (STICKER)
========================== */
addToCartBtn?.addEventListener("click", () => {
  const productImage = darkMode ? "images/sticker-dark.png" : "images/sticker-light.png";
  const productName = darkMode ? "AttackShark X11 Black Sticker" : "AttackShark X11 White Sticker";
  
  const existingItem = cartItems.find(item => item.image === productImage);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.push({
      name: productName,
      image: productImage,
      price: PRICE,
      quantity: 1
    });
  }
  
  updateCartCount();
  renderCartItems();
  
  showStatus("🛒", "Added to Cart", "Item added successfully!");
  setTimeout(() => hideStatus(), 1500);
});

/* ==========================
   ADD TO CART - PRODUCT 2
========================== */
addToCartBtn2?.addEventListener("click", () => {
  const productImage = darkMode ? "images/sticker2-dark.png" : "images/sticker2-light.png";
  const productName = darkMode ? "AttackShark X11 Black" : "AttackShark X11 White";
  
  const existingItem = cartItems.find(item => item.image === productImage);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.push({
      name: productName,
      image: productImage,
      price: PRICE,
      quantity: 1
    });
  }
  
  updateCartCount();
  renderCartItems();
  
  showStatus("🛒", "Added to Cart", "Item added successfully!");
  setTimeout(() => hideStatus(), 1500);
});

/* ==========================
   RENDER CART ITEMS
========================== */
function renderCartItems() {
  if (!cartItemsContainer) return;
  
  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 20px;">Your cart is empty</p>';
    if (cartTotal) cartTotal.textContent = "0.00";
    return;
  }
  
  let html = "";
  
  cartItems.forEach((item, index) => {
    html += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-product-img">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>$${item.price.toFixed(2)}</p>
        </div>
        <div class="cart-qty-wrapper">
          <button onclick="decreaseQty(${index})" class="qty-btn">-</button>
          <input type="number" id="qtyInput-${index}" class="qty-input" min="1" max="${MAX_QUANTITY}" value="${item.quantity}" onchange="updateQty(${index}, this.value)">
          <button onclick="increaseQty(${index})" class="qty-btn">+</button>
        </div>
        <button onclick="removeCartItem(${index})" class="remove-btn">✕</button>
      </div>
    `;
  });
  
  cartItemsContainer.innerHTML = html;
  
  if (cartTotal) cartTotal.textContent = getCartTotal().toFixed(2);
}

/* ==========================
   QUANTITY CONTROLS
========================== */
function increaseQty(index) {
  const totalQty = getTotalQuantity();
  
  if (totalQty >= MAX_QUANTITY) {
    showStatus("⚠️", "Max Quantity", `Maximum ${MAX_QUANTITY} pieces!`);
    setTimeout(() => hideStatus(), 1500);
    return;
  }
  
  cartItems[index].quantity++;
  updateCartCount();
  renderCartItems();
}

function decreaseQty(index) {
  if (cartItems[index].quantity > 1) {
    cartItems[index].quantity--;
    updateCartCount();
    renderCartItems();
  }
}

function updateQty(index, value) {
  let qty = parseInt(value);
  
  if (isNaN(qty) || qty < 1) {
    qty = 1;
  }
  
  const totalQty = getTotalQuantity();
  const currentItemQty = cartItems[index].quantity;
  const newTotal = totalQty - currentItemQty + qty;
  
  if (newTotal > MAX_QUANTITY) {
    qty = MAX_QUANTITY - (totalQty - currentItemQty);
    showStatus("⚠️", "Max Quantity", `Maximum ${MAX_QUANTITY} pieces total!`);
    setTimeout(() => hideStatus(), 1500);
  }
  
  if (qty < 1) qty = 1;
  
  cartItems[index].quantity = qty;
  updateCartCount();
  renderCartItems();
}

window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.updateQty = updateQty;

/* ==========================
   REMOVE ITEM
========================== */
function removeCartItem(index) {
  cartItems.splice(index, 1);
  updateCartCount();
  renderCartItems();
}

window.removeCartItem = removeCartItem;

/* ==========================
   CHECKOUT
========================== */
checkoutBtn?.addEventListener("click", () => {
  if (cartItems.length === 0) {
    showStatus("⚠️", "Empty Cart", "Add items to cart first!");
    setTimeout(() => hideStatus(), 1500);
    return;
  }
  
  cartModal.classList.remove("active");
  
  showStatus("🚚", "Processing Order", "Your package is on the way...", true);
  
  setTimeout(() => {
    statusIcon.classList.remove("truck");
    statusIcon.innerHTML = "✔️";
    statusIcon.classList.add("check");
    statusTitle.textContent = "Order Confirmed";
    statusText.textContent = "Thank you for choosing AttackShark X11";
  }, 2500);
  
  setTimeout(() => {
    statusIcon.classList.remove("check");
    statusIcon.innerHTML = "📦";
    statusTitle.textContent = "In Transit";
    statusText.textContent = "Waiting for courier update...";
  }, 4500);
  
  setTimeout(() => {
    hideStatus();
    cartItems = [];
    updateCartCount();
    renderCartItems();
  }, 6500);
});

/* ==========================
   STATUS POPUP
========================== */
function showStatus(icon, title, text, animated = false) {
  statusIcon.innerHTML = icon;
  statusTitle.textContent = title;
  statusText.textContent = text;
  statusPopup.classList.add("active");
  
  if (animated) {
    statusIcon.classList.add("truck");
  } else {
    statusIcon.classList.remove("truck");
  }
}

function hideStatus() {
  statusPopup.classList.remove("active");
  statusIcon.classList.remove("truck", "check");
}

/* ==========================
   SMOOTH SCROLL
========================== */
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

document.querySelectorAll(".nav-center a, #mobileSideMenu a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    scrollToSection(targetId);
  });
});

/* ==========================
   TIMELINE ANIMATION
========================== */
function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

function timelineScroll() {
  const items = document.querySelectorAll(".timeline-item");
  items.forEach(item => {
    if (isInViewport(item)) {
      item.classList.add("in-view");
    }
  });
}

window.addEventListener("scroll", timelineScroll);
window.addEventListener("load", timelineScroll);

/* ==========================
   SECTION SHADES
========================== */
function applySectionShades() {
  const sections = document.querySelectorAll("section");
  sections.forEach((sec, index) => {
    if (darkMode) {
      sec.style.backgroundColor = index % 2 === 0 ? "#0d1117" : "#151a20";
    } else {
      sec.style.backgroundColor = index % 2 === 0 ? "#f4f6f9" : "#e9edf1";
    }
  });
}

/* ==========================
   MOBILE MENU
========================== */
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileSideMenu = document.getElementById("mobileSideMenu");
const mobileOverlay = document.getElementById("mobileOverlay");

mobileMenuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  mobileSideMenu.classList.add("active");
  mobileOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

mobileOverlay?.addEventListener("click", () => {
  mobileSideMenu.classList.remove("active");
  mobileOverlay.classList.remove("active");
  document.body.style.overflow = "";
});

mobileSideMenu?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileSideMenu.classList.remove("active");
    mobileOverlay.classList.remove("active");
    document.body.style.overflow = "";
  });
});

/* ==========================
   INITIALIZATION
========================== */
function init() {
  updateThemeImages();
  updateProductNames();
  applySectionShades();
  timelineScroll();
  renderCartItems();
}

init();