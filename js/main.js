// Simple JavaScript for basic portfolio functionality

// Mobile Navigation Toggle
function setupMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });
  }
}

// Smooth Scrolling for Navigation Links
function setupSmoothScroll() {
  const navLinks = document.querySelectorAll(".nav__link");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
        });

        // Close mobile menu after clicking
        const navMenu = document.getElementById("nav-menu");
        const navToggle = document.getElementById("nav-toggle");
        if (navMenu && navToggle) {
          navMenu.classList.remove("active");
          navToggle.classList.remove("active");
        }
      }
    });
  });
}

// Initialize everything when page loads
document.addEventListener("DOMContentLoaded", function () {
  setupMobileNav();
  setupSmoothScroll();
});
