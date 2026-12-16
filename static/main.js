const langSwitch = document.getElementById("langSwitch");
let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-bn]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  langSwitch.textContent = language === "en" ? "বাংলা" : "English";
}
langSwitch.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "bn" : "en");
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
