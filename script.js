// Mobile Navigation Toggle
const mobileMenu = document.getElementById("mobile-menu");
const navMenu = document.querySelector(".nav-menu");

// Prevent browser from restoring scroll position on reload
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// Try to ensure we start at top on navigation / reload
window.addEventListener("beforeunload", () => {
  try {
    window.scrollTo(0, 0);
  } catch (e) {
    /* ignore */
  }
});

mobileMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  navMenu.classList.toggle("active");
  // toggle aria-expanded for accessibility
  const expanded = mobileMenu.classList.contains("active");
  mobileMenu.setAttribute("aria-expanded", expanded ? "true" : "false");
  // show/hide overlay
  const overlay = document.querySelector(".nav-overlay");
  if (overlay) {
    overlay.classList.toggle("active", expanded);
  }
  // update nav menu aria-hidden
  if (navMenu) navMenu.setAttribute("aria-hidden", expanded ? "false" : "true");
  // prevent background scroll while menu open
  document.body.classList.toggle("menu-open", expanded);
});

// Allow keyboard (Enter/Space) to toggle mobile menu
mobileMenu.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
    e.preventDefault();
    mobileMenu.click();
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    navMenu.classList.remove("active");
    // hide overlay when a link is clicked
    const overlay = document.querySelector(".nav-overlay");
    if (overlay) overlay.classList.remove("active");
    mobileMenu.setAttribute("aria-expanded", "false");
    if (navMenu) navMenu.setAttribute("aria-hidden", "true");
    // allow page to scroll again
    document.body.classList.remove("menu-open");
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 70; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// Create overlay element for mobile menu (if not present)
(function ensureOverlay() {
  if (!document.querySelector(".nav-overlay")) {
    const ov = document.createElement("div");
    ov.className = "nav-overlay";
    document.body.appendChild(ov);

    ov.addEventListener("click", () => {
      // close menu when overlay clicked
      mobileMenu.classList.remove("active");
      navMenu.classList.remove("active");
      mobileMenu.setAttribute("aria-expanded", "false");
      ov.classList.remove("active");
      if (navMenu) navMenu.setAttribute("aria-hidden", "true");
      // allow page to scroll again
      document.body.classList.remove("menu-open");
    });
  }
})();

// Ensure menu closes when resizing to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    mobileMenu.classList.remove("active");
    navMenu.classList.remove("active");
    const overlay = document.querySelector(".nav-overlay");
    if (overlay) overlay.classList.remove("active");
    mobileMenu.setAttribute("aria-expanded", "false");
    if (navMenu) navMenu.setAttribute("aria-hidden", "true");
    // ensure body can scroll again
    document.body.classList.remove("menu-open");
  }
});

// Close mobile menu with Escape key
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    mobileMenu.classList.remove("active");
    navMenu.classList.remove("active");
    const overlay = document.querySelector(".nav-overlay");
    if (overlay) overlay.classList.remove("active");
    mobileMenu.setAttribute("aria-expanded", "false");
    if (navMenu) navMenu.setAttribute("aria-hidden", "true");
    // allow page to scroll again
    document.body.classList.remove("menu-open");
  }
});

// Navbar background change on scroll + active link highlight + subtle parallax
const navbar = document.querySelector(".navbar");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const hoverZone = document.getElementById("nav-hover-zone");
let lastScrollY = window.scrollY;
let ticking = false;

function updateNavbarVisibility() {
  const currentY = window.scrollY;
  const atTop = currentY <= 10;
  const scrollingDown = currentY > lastScrollY && currentY > 120;
  const scrollingUp = currentY < lastScrollY;

  if (atTop) {
    navbar.classList.remove("hidden");
  } else if (scrollingDown) {
    navbar.classList.add("hidden");
  } else if (scrollingUp) {
    navbar.classList.remove("hidden");
  }
  lastScrollY = currentY;
}

function updateNavbarState() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

function updateActiveLink() {
  let currentId = null;
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const id = href && href.startsWith("#") ? href.substring(1) : null;
    if (id && id === currentId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

function parallaxHero() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const y = window.scrollY * 0.1;
  hero.style.backgroundPosition = `center ${y}px`;
}

function onScroll() {
  updateNavbarState();
  updateActiveLink();
  parallaxHero();
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateNavbarVisibility();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", onScroll);

// Reveal navbar on hover at top edge
if (hoverZone) {
  hoverZone.addEventListener("mouseenter", () => {
    navbar.classList.remove("hidden");
  });
  hoverZone.addEventListener("mouseleave", () => {
    navbar.classList.add("hidden");
  });
}

// Hover on the navbar itself should keep it visible
navbar.addEventListener("mouseenter", () => {
  navbar.classList.remove("hidden");
});
navbar.addEventListener("mouseleave", () => {
  if (window.scrollY > 10) {
    navbar.classList.add("hidden");
  }
});

// Form submission handling
const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const subject = this.querySelectorAll('input[type="text"]')[1].value;
    const message = this.querySelector("textarea").value;

    // Simple validation
    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Simulate form submission
    alert("Thank you for your message! We will get back to you soon.");
    this.reset();
  });
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateSelectors = [
    ".service-card",
    ".portfolio-item",
    ".stat",
    ".about-text",
    ".about-stats",
  ];
  const animateElements = document.querySelectorAll(
    animateSelectors.join(", ")
  );

  animateElements.forEach((el) => {
    el.classList.add("reveal");
    const delay = Math.min(300, Array.from(animateElements).indexOf(el) * 80);
    el.style.transitionDelay = `${delay}ms`;
    observer.observe(el);
  });

  // Initial highlights
  updateNavbarState();
  updateActiveLink();
});

// Add loading animation
window.addEventListener("load", () => {
  // Ensure we start at the top (explicit) and then fade in
  try {
    window.scrollTo(0, 0);
  } catch (e) {
    /* ignore */
  }
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Particle background for hero
(function initParticles() {
  const canvas = document.getElementById("hero-particles");
  const canvases = [
    canvas,
    ...document.querySelectorAll(".section-particles"),
  ].filter(Boolean);
  if (!canvases.length) return;

  const scenes = canvases.map((c) => {
    const ctx = c.getContext("2d");
    let width = (c.width = c.offsetWidth);
    let height = (c.height = c.offsetHeight);
    const colorAttr = c.dataset.colors || "#60a5fa,#38bdf8,#93c5fd";
    const colors = colorAttr.split(",");
    const density = Number(c.dataset.density || 18000);
    const P_COUNT = Math.min(90, Math.floor((width * height) / density));
    let particles = [];

    function createParticle() {
      const speed = 0.3 + Math.random() * 0.7;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        r: 1 + Math.random() * 2,
        c: colors[Math.floor(Math.random() * colors.length)],
      };
    }

    function init() {
      particles = Array.from({ length: P_COUNT }, createParticle);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${1 - dist / 110})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      particles.forEach((p) => {
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });
    }

    function resize() {
      width = c.width = c.offsetWidth;
      height = c.height = c.offsetHeight;
      init();
    }

    window.addEventListener("resize", resize);
    init();
    return { draw };
  });

  function raf() {
    scenes.forEach((s) => s.draw());
    requestAnimationFrame(raf);
  }
  raf();
})();
