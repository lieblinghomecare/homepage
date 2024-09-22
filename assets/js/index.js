document.addEventListener("DOMContentLoaded", () => {
  const animatedItem = document.querySelector("[data-animate]");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animatedItem.classList.add("animated");
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px",
    threshold: 1,
  });

  observer.observe(animatedItem);
});
