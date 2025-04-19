document.addEventListener("DOMContentLoaded", () => {
  for (const item of document.querySelectorAll("[data-animate]")) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            item.classList.add("animated");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 1,
      }
    );

    observer.observe(item);
  }
});
