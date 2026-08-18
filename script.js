const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Minimal scroll reveal
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Project gallery lightbox
const galleryFigures = document.querySelectorAll(".gallery figure");

if (galleryFigures.length) {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = '<button aria-label="Close image">×</button><img alt="">';
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector("button");

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightboxImg.removeAttribute("src");
  };

  galleryFigures.forEach(figure => {
    figure.addEventListener("click", () => {
      const img = figure.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "";
      lightbox.classList.add("open");
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLightbox();
  });
}


// Dual profile-photo rotation: switch every 2 seconds with a soft cross-fade.
const profileSlides = Array.from(document.querySelectorAll(".profile-slide"));

if (profileSlides.length > 1) {
  let activeProfileIndex = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    window.setInterval(() => {
      profileSlides[activeProfileIndex].classList.remove("is-active");
      activeProfileIndex = (activeProfileIndex + 1) % profileSlides.length;
      profileSlides[activeProfileIndex].classList.add("is-active");
    }, 2000);
  }
}
