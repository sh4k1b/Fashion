// ---------- Gift Card Data ----------
const giftDesigns = [
  {
    img: "Birthday.jpeg",
    title: "Birthday",
    rating: 4.7,
    reviews: 58329,
    offer: "1 offer from $20.00",
  },
  {
    img: "Thank.jpg",
    title: "Thank You",
    rating: 4.6,
    reviews: 32458,
    offer: "1 offer from $20.00",
  },
  {
    img: "Congratulation.png",
    title: "Congratulations",
    rating: 4.8,
    reviews: 10234,
    offer: "1 offer from $20.00",
  },
  {
    img: "Anniversary.jpeg",
    title: "Anniversary",
    rating: 4.7,
    reviews: 23589,
    offer: "1 offer from $20.00",
  },
  {
    img: "Holiday.png",
    title: "Holiday",
    rating: 4.5,
    reviews: 18900,
    offer: "1 offer from $20.00",
  },
  {
    img: "Wedding.jpg",
    title: "Wedding",
    rating: 4.7,
    reviews: 8700,
    offer: "1 offer from $20.00",
  },
  {
    img: "R10.jpg",
    title: "Mother Day",
    rating: 4.6,
    reviews: 11234,
    offer: "1 offer from $20.00",
  },
  {
    img: "Baby.jpeg",
    title: "New Baby",
    rating: 4.8,
    reviews: 4300,
    offer: "1 offer from $20.00",
  },
  {
    img: "Graduation.jpg",
    title: "Graduation",
    rating: 4.7,
    reviews: 15234,
    offer: "1 offer from $20.00",
  },
  {
    img: "Get well soon.jpg",
    title: "Get Well Soon",
    rating: 4.5,
    reviews: 7800,
    offer: "1 offer from $20.00",
  },
];

const giftGrid = document.getElementById("giftDesigns");
let selectedDesign = giftDesigns[0].img;

// ---------- Render gift cards ----------
giftDesigns.forEach((gift) => {
  const card = document.createElement("div");
  card.className = "gift-card";

  card.innerHTML = `
    <img src="${gift.img}" alt="${gift.title}">
    <h4 class="gift-title">${gift.title}</h4>
    <div class="gift-rating">★ ${
      gift.rating
    } out of 5 stars ${gift.reviews.toLocaleString()}</div>
    <div class="gift-offer">${gift.offer}</div>
  `;

  // ✅ Click event: select + navigate to detail page
  card.addEventListener("click", () => {
    // Highlight selected card
    document
      .querySelectorAll(".gift-card")
      .forEach((c) => (c.style.border = "none"));
    card.style.border = "2px solid #ffb347";

    // Navigate to gift-detail.html with gift data
    const giftInfo = encodeURIComponent(JSON.stringify(gift));
    window.location.href = `giftcarddetails.html?gift=${giftInfo}`;
  });

  giftGrid.appendChild(card);
});

// Pre-select first card border
giftGrid.firstChild.style.border = "2px solid #ffb347";
