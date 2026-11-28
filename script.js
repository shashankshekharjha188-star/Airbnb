const cards = [...document.querySelectorAll(".stay-card")];
const categoryButtons = [...document.querySelectorAll(".category")];
const destinationInput = document.getElementById("destination");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const grid = document.getElementById("listingGrid");
const toast = document.getElementById("toast");
let activeCategory = "all";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function filterCards() {
  const query = destinationInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const categories = card.dataset.category.split(" ");
    const matchesCategory = activeCategory === "all" || categories.includes(activeCategory);
    const matchesPlace = !query || card.dataset.location.toLowerCase().includes(query) ||
      card.querySelector(".stay-title strong").textContent.toLowerCase().includes(query);
    const show = matchesCategory && matchesPlace;
    card.hidden = !show;
    if (show) visible++;
  });
  resultsCount.textContent = `Discover ${visible} ${visible === 1 ? "unique stay" : "unique stays"}`;
  emptyState.hidden = visible !== 0;
  grid.hidden = visible === 0;
}

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    filterCards();
  });
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  filterCards();
  document.querySelector(".listing-section").scrollIntoView({ behavior: "smooth" });
});
destinationInput.addEventListener("input", filterCards);

document.querySelectorAll(".heart").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    button.classList.toggle("saved");
    button.textContent = button.classList.contains("saved") ? "♥" : "♡";
    showToast(button.classList.contains("saved") ? "Added to your wishlist" : "Removed from your wishlist");
  });
});

document.getElementById("priceToggle").addEventListener("change", event => {
  document.querySelectorAll(".price").forEach(price => {
    const amount = Number(price.closest(".stay-card").dataset.price);
    price.innerHTML = event.target.checked
      ? `<b>₹${(amount * 5 * 1.12).toLocaleString("en-IN")}</b> total · 5 nights`
      : `<b>₹${amount.toLocaleString("en-IN")}</b> night`;
    price.classList.toggle("total", event.target.checked);
  });
});

document.getElementById("filterButton").addEventListener("click", () => {
  showToast("Filters are a frontend demo — more options coming soon!");
});
document.querySelector(".profile-button").addEventListener("click", () => showToast("Profile menu preview"));
document.getElementById("clearSearch").addEventListener("click", () => {
  destinationInput.value = "";
  activeCategory = "all";
  categoryButtons.forEach(item => item.classList.toggle("active", item.dataset.category === "all"));
  filterCards();
});
