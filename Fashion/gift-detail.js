// ---------- Parse gift info from URL ----------
const params = new URLSearchParams(window.location.search);
let giftData = null;

try {
  const dataStr = params.get("gift");
  if (!dataStr) throw new Error("Gift data not found in URL");
  giftData = JSON.parse(decodeURIComponent(dataStr));
} catch (err) {
  console.error(err);
  alert("Gift data not found. Please go back to the gift card page.");
  throw err;
}

// ---------- DOM Elements ----------
const giftImg = document.getElementById("giftImg");
const giftTitle = document.getElementById("giftTitle");
const giftPrice = document.getElementById("giftPrice");
const quantitySelect = document.getElementById("quantity");
const addCartBtn = document.getElementById("addcart");
const buyNowBtn = document.getElementById("buyNow");

// ---------- Initialize Gift Amount ----------
let selectedAmount = giftData.selectedAmount || giftData.price || 20;

// ---------- Populate Gift Card Info ----------
giftImg.src = giftData.img;
giftTitle.textContent = giftData.title;

// Set quantity from previous page if available
if (giftData.quantity) quantitySelect.value = giftData.quantity;

// ---------- Update Price ----------
function updateTotalPrice() {
  const qty = parseInt(quantitySelect.value) || 1;
  const total = selectedAmount * qty;
  giftPrice.textContent = `$${total.toFixed(2)}`;
}
quantitySelect.addEventListener("change", updateTotalPrice);
updateTotalPrice();

// ---------- Add to Cart ----------
addCartBtn.addEventListener("click", () => {
  const qty = parseInt(quantitySelect.value) || 1;
  const total = selectedAmount * qty;

  // Get existing cart or empty array
  let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

  // Add gift to cart
  cart.push({
    title: giftData.title,
    price: selectedAmount,
    quantity: qty,
    total: total,
    img: giftData.img,
  });

  // Save to sessionStorage
  sessionStorage.setItem("cart", JSON.stringify(cart));
  alert(
    `✅ Added ${giftData.title} x${qty} ($${total.toFixed(2)}) to your cart!`
  );
});

// ---------- Buy Now ----------
buyNowBtn.addEventListener("click", () => {
  const qty = parseInt(quantitySelect.value) || 1;
  const total = selectedAmount * qty;
  const confirmCOD = confirm(
    `Do you want to accept it??\nAmount: $${total.toFixed(2)}`
  );
  if (confirmCOD) {
    alert(`🎉 Your order of $${total.toFixed(2)} successfully received!`);
  } else {
    alert("❌ Order cancelled.");
  }
});
