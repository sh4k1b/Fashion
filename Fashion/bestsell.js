// ---------- PRODUCT DATA ----------
const products = [
  // --- Electronics ---
  {
    id: 1,
    title: "Wireless Earbuds Pro",
    price: 49.99,
    rating: 4.6,
    sales: 5200,
    bsr: 1,
    category: "Electronics",
    img: "Airbut.jpg",
  },
  {
    id: 2,
    title: "Gaming Mouse RGB",
    price: 39.99,
    rating: 4.4,
    sales: 2100,
    bsr: 4,
    category: "Electronics",
    img: "Mouse.jpg",
  },
  {
    id: 3,
    title: "Smart Fitness Band",
    price: 29.99,
    rating: 4.3,
    sales: 3400,
    bsr: 3,
    category: "Electronics",
    img: "watch.png",
  },
  {
    id: 4,
    title: "Noise Cancelling Headphones",
    price: 79.99,
    rating: 4.7,
    sales: 1800,
    bsr: 2,
    category: "Electronics",
    img: "R.jpeg",
  },

  // --- Home & Kitchen ---
  {
    id: 5,
    title: "Smart LED Lamp with App Control",
    price: 34.99,
    rating: 4.5,
    sales: 950,
    bsr: 1,
    category: "Home & Kitchen",
    img: "R1.jpeg",
  },
  {
    id: 6,
    title: "Electric Kettle 1.7L Stainless Steel",
    price: 25.99,
    rating: 4.6,
    sales: 2600,
    bsr: 3,
    category: "Home & Kitchen",
    img: "ketly.jpg",
  },
  {
    id: 7,
    title: "Non-stick Frying Pan 10 inch",
    price: 19.99,
    rating: 4.3,
    sales: 3300,
    bsr: 5,
    category: "Home & Kitchen",
    img: "pan.jpg",
  },
  {
    id: 8,
    title: "Aroma Diffuser with Essential Oils",
    price: 22.49,
    rating: 4.5,
    sales: 1600,
    bsr: 2,
    category: "Home & Kitchen",
    img: "R2.jpeg",
  },

  // --- Health & Personal Care ---
  {
    id: 9,
    title: "Electric Toothbrush Rechargeable",
    price: 44.99,
    rating: 4.7,
    sales: 2700,
    bsr: 1,
    category: "Health & Personal Care",
    img: "brush.jpg",
  },
  {
    id: 10,
    title: "Hair Dryer 2000W Ionic",
    price: 29.99,
    rating: 4.5,
    sales: 1900,
    bsr: 2,
    category: "Health & Personal Care",
    img: "hair.jpg",
  },
  {
    id: 11,
    title: "Massage Gun for Deep Tissue",
    price: 59.99,
    rating: 4.6,
    sales: 1100,
    bsr: 3,
    category: "Health & Personal Care",
    img: "massage.jpg",
  },
  {
    id: 12,
    title: "Face Steamer Spa Mist",
    price: 32.99,
    rating: 4.4,
    sales: 800,
    bsr: 5,
    category: "Health & Personal Care",
    img: "R8.jpeg",
  },

  // --- Stationery & Office Supplies ---
  {
    id: 13,
    title: "Gel Ink Pen Set (12 pcs)",
    price: 9.99,
    rating: 4.6,
    sales: 5500,
    bsr: 1,
    category: "Stationery & Office Supplies",
    img: "pen.jpg",
  },
  {
    id: 14,
    title: "A4 Spiral Notebook 200 pages",
    price: 6.99,
    rating: 4.4,
    sales: 4900,
    bsr: 3,
    category: "Stationery & Office Supplies",
    img: "A4.jpg",
  },
  {
    id: 15,
    title: "Desk Organizer Metal Mesh",
    price: 14.99,
    rating: 4.5,
    sales: 2200,
    bsr: 2,
    category: "Stationery & Office Supplies",
    img: "2.jpg",
  },
  {
    id: 16,
    title: "Sticky Notes Pad (6 colors)",
    price: 4.99,
    rating: 4.3,
    sales: 3600,
    bsr: 4,
    category: "Stationery & Office Supplies",
    img: "page.jpg",
  },
];

// ---------- DOM ELEMENTS ----------
const productGrid = document.getElementById("productGrid");
const sortSelect = document.getElementById("sortSelect");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("search");

// ---------- FUNCTIONS ----------
function populateCategories() {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });
}

function render(list) {
  productGrid.innerHTML = "";
  if (!list.length) {
    productGrid.innerHTML = `<div class="empty container">No products found.</div>`;
    return;
  }

  list.forEach((p) => {
    const card = document.createElement("div");

    card.className = "card";

    if (p.bsr && p.bsr <= 3) {
      card.innerHTML += `<div class="badge"><span>#${p.bsr}</span><span class="small-muted">Best Seller</span></div>`;
    } else if (p.bsr && p.bsr <= 10) {
      card.innerHTML += `<div class="badge" style="opacity:0.9"><span class="rank">#${p.bsr}</span><span class="small-muted">Top ${p.bsr}</span></div>`;
    }

    const thumb = document.createElement("div");
    thumb.className = "thumb";
    thumb.innerHTML = `<img src="${p.img}" alt="${p.title}">`;

    const info = document.createElement("div");
    info.className = "info";
    info.innerHTML = `
      <h3 class="title">${p.title}</h3>
      <div class="meta"><span class="star">★</span> ${
        p.rating
      } • <span class="small-muted">${p.sales.toLocaleString()} sold</span></div>
      <div class="price">$${p.price.toFixed(2)}</div>
      <div class="small-muted">${p.category}</div>
    `;

    card.appendChild(thumb);
    card.appendChild(info);
    productGrid.appendChild(card);
    card.addEventListener("click", () => {
      const productInfo = encodeURIComponent(JSON.stringify(p));
      window.location.href = `product-detail.html?product=${productInfo}`;
    });
  });
}

function sortProducts(list, mode) {
  const copy = [...list];
  switch (mode) {
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "sales":
      return copy.sort((a, b) => b.sales - a.sales);
    case "bestseller":
    default:
      return copy.sort((a, b) => a.bsr - b.bsr);
  }
}

function updateView() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const sortMode = sortSelect.value;

  let filtered = products.filter((p) => {
    const matchCat = cat === "all" || p.category === cat;
    const matchSearch = q === "" || p.title.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  filtered = sortProducts(filtered, sortMode);
  render(filtered);
}

// ---------- EVENTS ----------
searchInput.addEventListener("input", updateView);
sortSelect.addEventListener("change", updateView);
categoryFilter.addEventListener("change", updateView);

// ---------- INIT ----------
populateCategories();
updateView();
