const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
let currentLang = "en";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  document.body.classList.toggle("hindi", lang === "hi");
  document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
    el.innerHTML = el.dataset[lang];
  });
  langToggle.textContent = lang === "en" ? "हिंदी" : "English";
}
langToggle.addEventListener("click", () => setLanguage(currentLang === "en" ? "hi" : "en"));
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
