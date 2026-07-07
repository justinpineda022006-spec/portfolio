const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const year = document.querySelector("#year");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const portfolioBook = document.querySelector(".portfolio-book");

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

portfolioBook.addEventListener("click", () => {
  const isOpen = portfolioBook.classList.toggle("is-open");
  portfolioBook.setAttribute("aria-expanded", String(isOpen));
  portfolioBook.setAttribute("aria-label", isOpen ? "Close portfolio book" : "Open portfolio book");
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thanks! Your message is ready to connect to a backend or email service.";
  contactForm.reset();
});
