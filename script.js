
const products = [
  {
    id: "classic",
    name: "Classic Slab Guard",
    description: "Everyday protection for your graded card collection.",
    price: null,
    tag: "ESSENTIAL SERIES"
  },
  {
    id: "premium",
    name: "Premium Slab Guard",
    description: "Premium protection for your favourite slabs.",
    price: null,
    tag: "PREMIUM SERIES"
  },
  {
    id: "collector",
    name: "Collector Edition",
    description: "A distinctive design for your collection.",
    price: null,
    tag: "COLLECTOR SERIES"
  }
];

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("slabvault-cart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("slabvault-cart", JSON.stringify(cart));
  updateCounter();
}

function updateCounter() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
  });
}

function showMessage(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.style.display = "block";

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 2200);
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      quantity: 1,
      price: product.price
    });
  }

  saveCart(cart);
  showMessage(product.name + " added to your bag!");
}

function changeQuantity(id, amount) {
  const cart = getCart();
  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.quantity += amount;

  const updated = cart.filter(p => p.quantity > 0);
  saveCart(updated);
  renderBag();
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  renderBag();
  showMessage("Item removed.");
}

function renderBag() {
  const container = document.getElementById("bag-items");
  const total = document.getElementById("bag-total");

  if (!container || !total) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty">
        <h2>Your bag is empty.</h2>
        <p>Looks like you haven't added anything yet.</p>
        <br>
        <a href="shop.html" class="btn">EXPLORE SHOP</a>
      </div>
    `;

    total.innerHTML = "";
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>Price to be confirmed</p>
      </div>

      <div class="quantity">
        <button onclick="changeQuantity('${item.id}', -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity('${item.id}', 1)">+</button>
        <button class="remove" onclick="removeFromCart('${item.id}')">
          REMOVE
        </button>
      </div>
    </div>
  `).join("");

  total.innerHTML = `
    <div class="cart-total">
      <span>Subtotal</span>
      <span>Price TBC</span>
    </div>
  `;
}

function renderCheckout() {
  const container = document.getElementById("checkout-items");
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty">
        <h2>Your bag is empty.</h2>
        <a href="shop.html" class="btn">GO TO SHOP</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    ${cart.map(item => `
      <p>
        <strong>${item.name}</strong>
        × ${item.quantity}
        — Price TBC
      </p>
    `).join("")}
    <div class="cart-total">
      <span>Total</span>
      <span>Price TBC</span>
    </div>
  `;
}

function demoCheckout() {
  const cart = getCart();

  if (cart.length === 0) {
    showMessage("Your bag is empty.");
    return;
  }

  alert("This is a checkout preview. No payment or order has been processed.");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCounter();
  renderBag();
  renderCheckout();

  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.add);
    });
  });
});

