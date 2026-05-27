(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Highlight active nav link on scroll
  const sections = document.querySelectorAll("#about, #projects, #photography");
  const navLinks = document.querySelectorAll(".hero-nav a");

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const isActive = link.getAttribute("href") === `#${id}`;
              link.style.color = isActive ? "var(--blue-dark)" : "";
              link.style.opacity = isActive ? "1" : "0.45";
            });
          }
        });
      },
      { threshold: 0.25, rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

})();
