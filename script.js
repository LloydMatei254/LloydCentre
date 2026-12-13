const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const servicesDropdown = document.querySelector(".nav-dropdown");
const servicesToggle = servicesDropdown?.querySelector(".nav-dropdown-toggle");
const contactForm = document.querySelector(".contact-form");

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
  if (servicesDropdown) servicesDropdown.open = false;
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    if (servicesDropdown) servicesDropdown.open = false;
  });
});

document.addEventListener("click", (event) => {
  if (servicesDropdown && !servicesDropdown.contains(event.target)) {
    servicesDropdown.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && servicesDropdown?.open) {
    servicesDropdown.open = false;
    servicesToggle?.focus();
  }
});

contactForm?.addEventListener("submit", () => {
  const name = contactForm.querySelector("#contact-name").value.trim();
  const email = contactForm.querySelector("#contact-email").value.trim();
  const service = contactForm.querySelector("#contact-service").value;
  const message = contactForm.querySelector("#contact-message").value.trim();
  const textField = contactForm.querySelector("#contact-whatsapp-message");

  textField.value = `Hello Aeline, my name is ${name} (${email}). I'm interested in ${service}.\n\n${message}`;
});
