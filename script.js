// ===== PIZZA ROMA - BRESLES =====
// Script principal

document.addEventListener("DOMContentLoaded", function () {

  // ----- NAVBAR SCROLL -----
  const navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    updateActiveLink();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // ----- MOBILE TOGGLE -----
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
      const isOpen = navLinks.classList.contains("open");
      navToggle.setAttribute("aria-expanded", isOpen);
    });
    // Close when clicking a link
    navLinks.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
      });
    });
    // Close when clicking outside
    document.addEventListener("click", function (e) {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove("open");
      }
    });
  }

  // ----- ACTIVE NAV LINK -----
  const sections = document.querySelectorAll("section[id]");
  const navLinkItems = document.querySelectorAll(".nav-link");
  function updateActiveLink() {
    let current = "";
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.id;
      }
    });
    navLinkItems.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }

  // ----- SCROLL REVEAL -----
  const revealElements = document.querySelectorAll(
    ".about-text, .about-logo, .menu-card, .special-card, .info-card, .gallery-item, .cta-box"
  );
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach(function (el, i) {
    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    el.style.transition = "opacity 0.65s ease " + i * 0.07 + "s, transform 0.65s ease " + i * 0.07 + "s";
    observer.observe(el);
  });

  // Reveal class
  document.head.insertAdjacentHTML(
    "beforeend",
    "<style>.revealed { opacity: 1 !important; transform: translateY(0) !important; }</style>"
  );

  // ----- GALLERY LIGHTBOX -----
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = createLightbox();
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector(".lb-img");
  const lbClose = lightbox.querySelector(".lb-close");
  const lbCaption = lightbox.querySelector(".lb-caption");

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      const img = item.querySelector("img");
      const caption = item.querySelector(".gallery-overlay span");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = caption ? caption.textContent : "";
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function createLightbox() {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML =
      '<div class="lb-inner">' +
        '<button class="lb-close" aria-label="Fermer">&times;</button>' +
        '<img class="lb-img" src="" alt="" />' +
        '<p class="lb-caption"></p>' +
      "</div>";
    const style = document.createElement("style");
    style.textContent =
      ".lightbox { display:none; position:fixed; inset:0; z-index:9999; background:rgba(0,0,0,0.94); align-items:center; justify-content:center; padding:24px; }" +
      ".lightbox.open { display:flex; animation:lbFade .25s ease; }" +
      "@keyframes lbFade { from{opacity:0} to{opacity:1} }" +
      ".lb-inner { position:relative; max-width:90vw; max-height:90vh; text-align:center; }" +
      ".lb-img { max-width:100%; max-height:80vh; border-radius:12px; box-shadow:0 8px 64px rgba(0,0,0,0.8); }" +
      ".lb-caption { color:rgba(245,240,232,0.7); font-size:0.9rem; margin-top:14px; font-family:'Inter',sans-serif; }" +
      ".lb-close { position:absolute; top:-16px; right:-16px; background:rgba(192,57,43,0.9); color:#fff; border:none; width:36px; height:36px; border-radius:50%; font-size:1.3rem; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:.2s; }" +
      ".lb-close:hover { background:#e63946; transform:scale(1.1); }";
    document.head.appendChild(style);
    return lb;
  }

  // ----- HAMBURGER ANIMATION -----
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      const spans = navToggle.querySelectorAll("span");
      const isOpen = navLinks.classList.contains("open");
      if (isOpen) {
        spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
        spans[1].style.opacity = "0";
        spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
      } else {
        spans[0].style.transform = "";
        spans[1].style.opacity = "1";
        spans[2].style.transform = "";
      }
    });
  }

  console.log("Pizza Roma - Bresles | Site charge avec succes!");
});
