// ---------- ALL PRODUCTS ----------
const products = [
  // Shop Products
  { title: "Wireless Earbuds Pro", page: "shop.html", category: "Electronics" },
  { title: "Smart Fitness Band", page: "shop.html", category: "Electronics" },
  {
    title: "Electric Toothbrush",
    page: "shop.html",
    category: "Health & Personal Care",
  },
  {
    title: "Gel Ink Pen Set (12 pcs)",
    page: "shop.html",
    category: "Stationery & Office Supplies",
  },
  { title: "Gaming Mouse RGB", page: "shop.html", category: "Electronics" },
  {
    title: "Hair Dryer",
    page: "shop.html",
    category: "Health & Personal Care",
  },
  {
    title: "Massage Gun",
    page: "shop.html",
    category: "Health & Personal Care",
  },
  { title: "Smart LED Lamp", page: "shop.html", category: "Home & Kitchen" },
  {
    title: "Electric Kettle 1.7L",
    page: "shop.html",
    category: "Home & Kitchen",
  },
  {
    title: "Robot Vacuum Cleaner",
    page: "shop.html",
    category: "Home & Kitchen",
  },

  // Gift Cards
  {
    title: "Amazon Gift Card $20",
    page: "giftcard.html",
    category: "Gift Card",
  },
  {
    title: "Amazon Gift Card $50",
    page: "giftcard.html",
    category: "Gift Card",
  },
  {
    title: "Amazon Gift Card $100",
    page: "giftcard.html",
    category: "Gift Card",
  },
];

// ---------- DOM ELEMENTS ----------
const searchInput = document.querySelector(".src");
const searchBtn = document.querySelector(".btn");

// Optional: category filter if you want
// const categoryFilter = document.getElementById("categoryFilter");

function updateView() {
  const q = searchInput.value.trim().toLowerCase();
  // const cat = categoryFilter.value; // If you have category dropdown
  let filtered = products.filter((p) => {
    // const matchCat = cat === "all" || p.category === cat;
    const matchSearch = q === "" || p.title.toLowerCase().includes(q);
    return matchSearch; // && matchCat;
  });

  if (filtered.length === 0) {
    alert("This product is not available");
    return;
  }

  if (filtered.length === 1) {
    // Only one match → go to that page
    window.location.href = filtered[0].page;
  } else {
    // Multiple matches → go to the page of the first match
    // Or redirect to shop page to see all filtered products
    window.location.href = "shop.html";
  }
}

// ---------- EVENTS ----------
searchBtn.addEventListener("click", updateView);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") updateView();
});
