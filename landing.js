const slides = [...document.querySelectorAll(".carousel-slide")];
const dotsContainer = document.querySelector("#carouselDots");
const prevButton = document.querySelector("#prevSlide");
const nextButton = document.querySelector("#nextSlide");
let activeSlide = 0;
let slideTimer;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === activeSlide);
  });
  document.querySelectorAll(".carousel-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeSlide);
  });
}

function queueNextSlide() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(activeSlide + 1), 7000);
}

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "carousel-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Tampilkan slide ${index + 1}`);
  dot.addEventListener("click", () => {
    showSlide(index);
    queueNextSlide();
  });
  dotsContainer.appendChild(dot);
});

prevButton.addEventListener("click", () => {
  showSlide(activeSlide - 1);
  queueNextSlide();
});

nextButton.addEventListener("click", () => {
  showSlide(activeSlide + 1);
  queueNextSlide();
});

showSlide(0);
queueNextSlide();
