// ---------- ALL PRODUCTS ----------
const products = [
  // Best Sellers
  {
    id: 1,
    title: "Wireless Earbuds Pro",
    price: 49.99,
    rating: 4.6,
    sales: 5200,
    bsr: 1,
    category: "Best Sellers",
    img: "Airbut.jpg",
  },
  {
    id: 3,
    title: "Smart Fitness Band",
    price: 29.99,
    rating: 4.3,
    sales: 3400,
    bsr: 3,
    category: "Best Sellers",
    img: "watch.png",
  },
  {
    id: 9,
    title: "Electric Toothbrush",
    price: 44.99,
    rating: 4.7,
    sales: 2700,
    bsr: 1,
    category: "Best Sellers",
    img: "brush.jpg",
  },
  {
    id: 13,
    title: "Gel Ink Pen Set (12 pcs)",
    price: 9.99,
    rating: 4.6,
    sales: 5500,
    bsr: 1,
    category: "Best Sellers",
    img: "pen.jpg",
  },

  // Electronics
  {
    id: 2,
    title: "Gaming Mouse RGB",
    price: 39.99,
    rating: 4.4,
    sales: 2100,
    category: "Electronics",
    img: "Mouse.jpg",
  },
  {
    id: 17,
    title: "Bluetooth Speaker Portable",
    price: 45.99,
    rating: 4.5,
    sales: 1600,
    category: "Electronics",
    img: "blutooth.jpg",
  },
  {
    id: 18,
    title: "4K Action Camera",
    price: 89.99,
    rating: 4.4,
    sales: 700,
    category: "Electronics",
    img: "mini.jpg",
  },
  {
    id: 19,
    title: "Mini Projector Home Cinema",
    price: 79.99,
    rating: 4.3,
    sales: 500,
    category: "Electronics",
    img: "mc.jpg",
  },
  {
    id: 34,
    title: "Power Bank 20000mAh",
    price: 39.99,
    rating: 4.6,
    sales: 3100,
    category: "Electronics",
    img: "power.jpeg",
  },
  {
    id: 35,
    title: "Smart Doorbell Camera",
    price: 89.99,
    rating: 4.7,
    sales: 600,
    category: "Electronics",
    img: "door.jpg",
  },

  // Home & Kitchen
  {
    id: 5,
    title: "Smart LED Lamp",
    price: 34.99,
    rating: 4.5,
    sales: 950,
    category: "Home & Kitchen",
    img: "R1.jpeg",
  },
  {
    id: 6,
    title: "Electric Kettle 1.7L",
    price: 25.99,
    rating: 4.6,
    sales: 2600,
    category: "Home & Kitchen",
    img: "ketly.jpg",
  },
  {
    id: 21,
    title: "Robot Vacuum Cleaner",
    price: 199.99,
    rating: 4.8,
    sales: 1200,
    category: "Home & Kitchen",
    img: "R.jpeg",
  },
  {
    id: 22,
    title: "Smart Air Purifier",
    price: 149.99,
    rating: 4.6,
    sales: 1100,
    category: "Home & Kitchen",
    img: "air.jpg",
  },

  // Health & Personal Care
  {
    id: 10,
    title: "Hair Dryer 2000W Ionic",
    price: 29.99,
    rating: 4.5,
    sales: 1900,
    category: "Health & Personal Care",
    img: "hair.jpg",
  },
  {
    id: 11,
    title: "Massage Gun",
    price: 59.99,
    rating: 4.6,
    sales: 1100,
    category: "Health & Personal Care",
    img: "massage.jpg",
  },
  {
    id: 25,
    title: "Yoga Mat Non-slip",
    price: 25.99,
    rating: 4.7,
    sales: 1900,
    category: "Health & Personal Care",
    img: "R9.jpeg",
  },
  {
    id: 26,
    title: "Neck Massager Pillow",
    price: 35.99,
    rating: 4.6,
    sales: 1400,
    category: "Health & Personal Care",
    img: "pilo.jpg",
  },
  {
    id: 32,
    title: "Smart Thermometer",
    price: 19.99,
    rating: 4.4,
    sales: 1600,
    category: "Health & Personal Care",
    img: "R3.jpeg",
  },

  // Stationery & Office Supplies
  {
    id: 28,
    title: "Desk LED Lamp Adjustable",
    price: 18.99,
    rating: 4.4,
    sales: 1500,
    category: "Stationery & Office Supplies",
    img: "R4.jpeg",
  },
  {
    id: 29,
    title: "Ergonomic Office Chair",
    price: 119.99,
    rating: 4.7,
    sales: 500,
    category: "Stationery & Office Supplies",
    img: "R5.jpeg",
  },
  {
    id: 30,
    title: "Laptop Stand Adjustable",
    price: 29.99,
    rating: 4.6,
    sales: 900,
    category: "Stationery & Office Supplies",
    img: "ls.jpg",
  },
  {
    id: 31,
    title: "Wireless Keyboard & Mouse",
    price: 34.99,
    rating: 4.5,
    sales: 1300,
    category: "Stationery & Office Supplies",
    img: "wireless.jpeg",
  },
];

// ---------- DOM ELEMENTS ----------
const shopContent = document.getElementById("shopContent");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

// ---------- FUNCTIONS ----------
function render(list) {
  shopContent.innerHTML = "";
  if (!list.length) {
    shopContent.innerHTML = `<div class="empty container">No products found.</div>`;
    return;
  }

  const categories = [...new Set(list.map((p) => p.category))];
  categories.forEach((cat) => {
    const section = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = cat;
    title.style.marginTop = "30px";
    section.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "grid";

    list
      .filter((p) => p.category === cat)
      .forEach((p) => {
        const card = document.createElement("div");
        card.className = "card";

        if (p.bsr && cat === "Best Sellers") {
          card.innerHTML += `<div class="badge"><span>#${p.bsr}</span><span class="small-muted">Best Seller</span></div>`;
        }

        card.innerHTML += `
          <div class="thumb"><img src="${p.img}" alt="${p.title}"></div>
          <div class="info">
            <h3 class="title">${p.title}</h3>
            <div class="meta"><span class="star">★</span> ${
              p.rating
            } • <span class="small-muted">${p.sales.toLocaleString()} sold</span></div>
            <div class="price">$${p.price.toFixed(2)}</div>
            <div class="small-muted">${p.category}</div>
          </div>
        `;

        // Click to product detail
        card.addEventListener("click", () => {
          const productInfo = encodeURIComponent(JSON.stringify(p));
          window.location.href = `product-detail.html?product=${productInfo}`;
        });

        grid.appendChild(card);
      });

    section.appendChild(grid);
    shopContent.appendChild(section);
  });
}

// ---------- SORT FUNCTION ----------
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
      return copy.sort((a, b) => (a.bsr || 999) - (b.bsr || 999));
  }
}

// ---------- UPDATE VIEW ----------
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

// ---------- POPULATE CATEGORY FILTER ----------
function populateCategories() {
  const cats = ["all", ...new Set(products.map((p) => p.category))];
  cats.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categoryFilter.appendChild(opt);
  });
}

// ---------- EVENTS ----------
searchInput.addEventListener("input", updateView);
categoryFilter.addEventListener("change", updateView);
sortSelect.addEventListener("change", updateView);

// ---------- INIT ----------
populateCategories();
updateView();
