let index = 0;
let cards = document.querySelectorAll(".card");
let lightbox = document.getElementById("lightbox");
let img = document.getElementById("lightbox-img");
let counter = document.getElementById("counter");

function openLightbox(card) {
  index = [...cards].indexOf(card);
  showImage();
  lightbox.style.display = "flex";
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function changeImage(step) {
  index += step;
  if (index < 0) index = cards.length - 1;
  if (index >= cards.length) index = 0;
  showImage();
}

function showImage() {
  img.src = cards[index].dataset.img;
  counter.innerText = `${index + 1} / ${cards.length}`;
}

/* Keyboard support */
document.addEventListener("keydown", e => {
  if (lightbox.style.display !== "flex") return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") changeImage(1);
  if (e.key === "ArrowLeft") changeImage(-1);
});

/* Filter */
function filterImages(type) {
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  event.target.classList.add("active");

  cards.forEach(card => {
    card.style.display =
      type === "all" || card.classList.contains(type)
        ? "block"
        : "none";
  });
}
