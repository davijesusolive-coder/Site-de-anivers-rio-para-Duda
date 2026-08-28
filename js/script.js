/* =============================================================
   FELIZ ANIVERSÁRIO, MARIA EDUARDA — script.js
   4 responsabilidades:
   1) Sequência de luzes de largada (abertura da página)
   2) Confete ao "lights out"
   3) Reveal dos elementos conforme o scroll
   4) Lightbox das fotos da galeria
   ============================================================= */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var CONFETTI_COLORS = ["#2E56C8", "#FFE29B", "#FFFFFF", "#16264F"];

  function launchConfetti(container, count) {
    if (!container) return;
    count = count || 70;
    for (var i = 0; i < count; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background =
        CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.animationDelay = Math.random() * 0.5 + "s";
      piece.style.animationDuration = 2.4 + Math.random() * 1.6 + "s";
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      container.appendChild(piece);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 4200);
      })(piece);
    }
  }

  function endIntro(overlay, confettiLayer) {
    if (!overlay) return;
    overlay.classList.add("is-hidden");
    launchConfetti(confettiLayer);
    setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 800);
  }

  function initIntro() {
    var overlay = document.getElementById("start-overlay");
    var skipBtn = document.getElementById("skip-btn");
    var confettiLayer = document.getElementById("confetti-layer");
    var lights = document.querySelectorAll(".light");

    if (!overlay) return;

    if (prefersReducedMotion) {
      endIntro(overlay, confettiLayer);
      return;
    }

    lights.forEach(function (light, i) {
      setTimeout(function () {
        light.classList.add("on");
      }, (i + 1) * 450);
    });

    var totalDelay = lights.length * 450 + 550;
    var autoTimer = setTimeout(function () {
      endIntro(overlay, confettiLayer);
    }, totalDelay);

    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        clearTimeout(autoTimer);
        endIntro(overlay, confettiLayer);
      });
    }
  }

  function initReveal() {
    var revealEls = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initLightbox() {
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightbox-img");
    var closeBtn = document.getElementById("lightbox-close");
    var galleryImgs = document.querySelectorAll(".gallery-item img");

    if (!lightbox || !lightboxImg) return;

    function open(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function close() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    galleryImgs.forEach(function (img) {
      img.addEventListener("click", function () {
        open(img.src, img.alt);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initIntro();
    initReveal();
    initLightbox();
  });
})();
/* =============================================================
   FELIZ ANIVERSÁRIO, MARIA EDUARDA — script.js
   4 responsabilidades:
   1) Sequência de luzes de largada (abertura da página)
   2) Confete ao "lights out"
   3) Reveal dos elementos conforme o scroll
   4) Lightbox das fotos da galeria
   ============================================================= */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var CONFETTI_COLORS = ["#2E56C8", "#FFE29B", "#FFFFFF", "#16264F"];

  function launchConfetti(container, count) {
    if (!container) return;
    count = count || 70;
    for (var i = 0; i < count; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background =
        CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.animationDelay = Math.random() * 0.5 + "s";
      piece.style.animationDuration = 2.4 + Math.random() * 1.6 + "s";
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      container.appendChild(piece);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 4200);
      })(piece);
    }
  }

  function endIntro(overlay, confettiLayer) {
    if (!overlay) return;
    overlay.classList.add("is-hidden");
    launchConfetti(confettiLayer);
    setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 800);
  }

  function initIntro() {
    var overlay = document.getElementById("start-overlay");
    var skipBtn = document.getElementById("skip-btn");
    var confettiLayer = document.getElementById("confetti-layer");
    var lights = document.querySelectorAll(".light");

    if (!overlay) return;

    if (prefersReducedMotion) {
      endIntro(overlay, confettiLayer);
      return;
    }

    lights.forEach(function (light, i) {
      setTimeout(function () {
        light.classList.add("on");
      }, (i + 1) * 450);
    });

    var totalDelay = lights.length * 450 + 550;
    var autoTimer = setTimeout(function () {
      endIntro(overlay, confettiLayer);
    }, totalDelay);

    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        clearTimeout(autoTimer);
        endIntro(overlay, confettiLayer);
      });
    }
  }

  function initReveal() {
    var revealEls = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initLightbox() {
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightbox-img");
    var closeBtn = document.getElementById("lightbox-close");
    var galleryImgs = document.querySelectorAll(".gallery-item img");

    if (!lightbox || !lightboxImg) return;

    function open(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function close() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    galleryImgs.forEach(function (img) {
      img.addEventListener("click", function () {
        open(img.src, img.alt);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initIntro();
    initReveal();
    initLightbox();
  });
})();
