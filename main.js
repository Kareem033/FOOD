const menu_btn = document.getElementById("menu-btn");
const nav_links = document.getElementById("nav-links");

menu_btn.addEventListener("click", () => {
  nav_links.classList.toggle("open");
});

// dots

const cards = document.querySelectorAll(".testimonial-card");
const dotsContainer = document.getElementById("dots");
let currentIndex = 0;

cards.forEach((_, idx) => {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => showSlide(idx));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dots span");
function showSlide(index) {
  cards.forEach((card) => card.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));
  cards[index].classList.add("active");
  dots[index].classList.add("active");
  currentIndex = index;
}

function autoSlide() {
  currentIndex = (currentIndex + 1) % cards.length;
  showSlide(currentIndex);
}

showSlide(currentIndex);
setInterval(autoSlide, 5000);

let year = new Date().getFullYear();
document.getElementById("date").textContent = year;
