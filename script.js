// ================================
//  FITFLEX SCRIPT.JS - Premium UI
// ================================

// Select elements
const menu = document.getElementById("item");
const bar = document.getElementById("bar");

// Toggle menu in mobile view
bar.addEventListener("click", () => {
  if (menu.style.right === "0px") {
    menu.style.right = "-300px";
  } else {
    menu.style.right = "0px";
  }
});

// Close menu when clicking any nav link
document.querySelectorAll("#item li a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.style.right = "-300px";
  });
});

// Close menu when clicking outside (only in mobile mode)
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && e.target !== bar) {
    menu.style.right = "-300px";
  }
});

// Navbar scroll shadow
const navbar = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(12, 12, 12, 0.92)";
    navbar.style.boxShadow = "0 3px 10px rgba(0,0,0,0.35)";
  } else {
    navbar.style.background = "rgba(12, 12, 12, 0.9)";
    navbar.style.boxShadow = "var(--shadow)";
  }
});
