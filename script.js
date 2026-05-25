const revealCard = document.querySelector(".reveal-card");
const revealSlider = document.querySelector(".reveal-slider");
const cursor = document.querySelector(".paint-cursor");

if (revealCard && revealSlider) {
  const updateReveal = () => {
    revealCard.style.setProperty("--split", `${revealSlider.value}%`);
  };
  revealSlider.addEventListener("input", updateReveal);
  updateReveal();
}

if (cursor && matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursor.style.opacity = "1";
  });

  document.querySelectorAll("a, button, input, select, textarea").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.style.width = "42px";
      cursor.style.height = "42px";
    });
    element.addEventListener("mouseleave", () => {
      cursor.style.width = "18px";
      cursor.style.height = "18px";
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".section, .service-grid article, .review-grid article, .gallery-item").forEach((item) => {
  item.classList.add("reveal-in");
  observer.observe(item);
});
