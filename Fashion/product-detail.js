// ---------- Load Product Data ----------
const params = new URLSearchParams(window.location.search);
let productData = null;

try {
  const dataStr = params.get("product");
  if (!dataStr) throw new Error("Product data not found in URL");
  productData = JSON.parse(decodeURIComponent(dataStr));
} catch (err) {
  console.error(err);
  alert("Product data not found. Please go back to the shop page.");
  throw err;
}

// ---------- Populate Product Info ----------
document.getElementById("productImg").src = productData.img;
document.getElementById("productTitle").textContent = productData.title;
document.getElementById("productRating").textContent = `★ ${
  productData.rating
} out of 5 • ${productData.sales.toLocaleString()} sold`;

const priceElement = document.getElementById("productPrice");
priceElement.textContent = `$${productData.price.toFixed(2)}`;

// ---------- Quantity Change Updates Price ----------
const quantitySelect = document.getElementById("quantity");

function updateTotalPrice() {
  const qty = parseInt(quantitySelect.value) || 1;
  const total = productData.price * qty;
  priceElement.textContent = `$${total.toFixed(2)}`;
}

quantitySelect.addEventListener("change", updateTotalPrice);
updateTotalPrice();

// ---------- Add to Cart ----------
document.getElementById("addcart").addEventListener("click", () => {
  const qty = parseInt(quantitySelect.value) || 1;
  const total = productData.price * qty;

  // Get existing cart or create new one
  let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

  // Check if product already exists in cart
  const existing = cart.find((item) => item.title === productData.title);
  if (existing) {
    existing.quantity += qty;
    existing.total = existing.quantity * productData.price;
  } else {
    cart.push({
      title: productData.title,
      price: productData.price,
      quantity: qty,
      total: total,
      img: productData.img,
    });
  }

  // Save updated cart
  sessionStorage.setItem("cart", JSON.stringify(cart));

  alert(`✅ ${productData.title} added to cart (${qty}x).`);
});

// ---------- Buy Now ----------
document.getElementById("buyNow").addEventListener("click", () => {
  const confirmCOD = confirm("Cash on delivery\nDo you want to accept it?");
  if (confirmCOD) {
    alert("🎉 Your order successfully received!");
  } else {
    alert("❌ Order cancelled.");
  }
});
