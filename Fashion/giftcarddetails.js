// ---------- Parse gift info from URL ----------
const params = new URLSearchParams(window.location.search);
const gift = params.has("gift")
  ? JSON.parse(decodeURIComponent(params.get("gift")))
  : null;

const main = document.getElementById("giftDetailMain");

if (!gift) {
  main.innerHTML = "<p>Gift card not found.</p>";
} else {
  main.innerHTML = `
    <h2>${gift.title} - (Instant Email or Text Delivery)</h2>
    
    <p><strong>Brand:</strong> Fashion.com</p>
    
    <div class="rating">★ ${gift.rating || 4.8} out of 5 stars • ${
    gift.reviews?.toLocaleString() || "10,234"
  } ratings</div>

    <h3>Design</h3>
    <div class="gift-designs">
      <img src="${gift.img}" alt="${
    gift.title
  }" style="width:200px;border-radius:12px;">
    </div>

    <h3>Gift Amount</h3>
    <div class="amount-buttons">
      <button>$20</button>
      <button>$30</button>
      <button>$50</button>
      <button>$75</button>
      <button>$100</button>
      <button>$150</button>
    </div>
    <p>Selected Amount: <span id="giftAmount">$20</span></p>

    <label for="quantity">Quantity:</label>
    <select id="quantity">
      <option>1</option>
      <option>2</option>
      <option>3</option>
      <option>4</option>
      <option>5</option>
    </select>

    <button id="buyGift">Buy Now</button>

    <h3>Product Details</h3>
    <ul>
      <li>Brand: Fashion.com</li>
      <li>Gift Card Redemption Type: Store-wide redemption</li>
      <li>Gift Card Validity Period: 10 years</li>
      <li>Manufacturer: Fashion.com</li>
      <li>Has Merchant Restrictions: No</li>
    </ul>
  `;

  const giftAmountSpan = document.getElementById("giftAmount");
  const amountButtons = document.querySelectorAll(".amount-buttons button");
  const quantitySelect = document.getElementById("quantity");
  const buyBtn = document.getElementById("buyGift");

  let selectedAmount = 20; // default

  // ---------- Click on gift amount buttons ----------
  amountButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedAmount = parseFloat(btn.textContent.replace("$", ""));
      giftAmountSpan.textContent = `$${selectedAmount}`;
    });
  });

  // ---------- Buy Now ----------
  buyBtn.addEventListener("click", () => {
    const qty = parseInt(quantitySelect.value) || 1;

    // Pass both gift data, selected amount and quantity via URL
    const giftParam = encodeURIComponent(
      JSON.stringify({ ...gift, selectedAmount, quantity: qty })
    );

    window.location.href = `gift-detail.html?gift=${giftParam}`;
  });
}
