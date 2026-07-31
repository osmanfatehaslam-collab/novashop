const products = [
  { id: 1, name: "Wireless Headphones", category: "Tech", price: 8999, icon: "🎧" },
  { id: 2, name: "Smart Lamp", category: "Office", price: 5499, icon: "💡" },
  { id: 3, name: "Everyday Backpack", category: "Lifestyle", price: 6999, icon: "🎒" },
  { id: 4, name: "Mechanical Keyboard", category: "Tech", price: 10999, icon: "⌨️" },
  { id: 5, name: "Desk Organizer", category: "Office", price: 2499, icon: "🗂️" },
  { id: 6, name: "Travel Bottle", category: "Lifestyle", price: 1999, icon: "🥤" },
  { id: 7, name: "Wireless Mouse", category: "Tech", price: 3499, icon: "🖱️" },
  { id: 8, name: "Notebook Set", category: "Office", price: 1799, icon: "📓" }
];

let cart = JSON.parse(localStorage.getItem("nova-cart")) || [];

const grid = document.querySelector("#productGrid");
const filter = document.querySelector("#categoryFilter");
const cartPanel = document.querySelector("#cartPanel");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const cartCount = document.querySelector("#cartCount");

const money = value => `Rs ${value.toLocaleString()}`;

function renderProducts() {
  const category = filter.value;
  const visible = products.filter(p => category === "all" || p.category === category);

  grid.innerHTML = visible.map(p => `
    <article class="product">
      <div class="product-image">${p.icon}</div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <h3>${p.name}</h3>
        <div class="product-price">${money(p.price)}</div>
        <button class="add-btn" data-add="${p.id}">Add to cart</button>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("nova-cart", JSON.stringify(cart));
}

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  if (!cart.length) {
    cartItems.innerHTML = '<div class="cart-row"><div><strong>Your cart is empty.</strong><p>Add a product to get started.</p></div></div>';
    cartTotal.textContent = money(0);
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div>
        <strong>${item.name}</strong>
        <p>${money(item.price)} × ${item.qty}</p>
      </div>
      <button class="remove" data-remove="${item.id}">Remove</button>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = money(total);
}

grid.addEventListener("click", e => {
  const id = Number(e.target.dataset.add);
  if (!id) return;
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });

  saveCart();
  renderCart();
  openCart();
});

cartItems.addEventListener("click", e => {
  const id = Number(e.target.dataset.remove);
  if (!id) return;
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
});

filter.addEventListener("change", renderProducts);
document.querySelector("#cartButton").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelector("#checkout").addEventListener("click", () => {
  if (!cart.length) return alert("Your cart is empty.");
  alert("Demo checkout: connect this button to a real payment system later.");
});

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
}

renderProducts();
renderCart();
