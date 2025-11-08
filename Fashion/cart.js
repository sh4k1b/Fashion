const cartItemsDiv = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

// Use sessionStorage to persist cart data until browser refresh
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

// ---------- RENDER CART ----------
function renderCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.textContent = "$0.00";
    return;
  }

  cart.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");

    itemDiv.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="cart-item-details">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-qty">Quantity: ${item.quantity}</div>
        <div class="cart-item-price">Price: $${item.price.toFixed(2)}</div>
        <div class="cart-item-total">Total: $${item.total.toFixed(2)}</div>
      </div>
      <button class="remove-btn" data-index="${index}">Remove</button>
    `;

    total += item.total;
    cartItemsDiv.appendChild(itemDiv);
  });

  cartTotal.textContent = `$${total.toFixed(2)}`;

  // ---------- REMOVE ITEM ----------
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.dataset.index);
      cart.splice(idx, 1);
      sessionStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
  });
}

renderCart();

// ---------- CHECKOUT ----------
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("🎉 Order placed successfully!");
  sessionStorage.removeItem("cart");
  cart = [];
  renderCart();
});

// ---------- RECEIVE NEW ITEMS ----------
window.addEventListener("storage", () => {
  cart = JSON.parse(sessionStorage.getItem("cart")) || [];
  renderCart();
});
