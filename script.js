
// AYUSH GROUP OF INDUSTRIES
// Website JavaScript

// Language Switcher
function setLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-en]").forEach(function(element) {
    element.textContent =
      lang === "mr"
        ? element.getAttribute("data-mr")
        : element.getAttribute("data-en");
  });

  localStorage.setItem("ayush-language", lang);
}

// Website Initialization
document.addEventListener("DOMContentLoaded", function() {

  // Load Saved Language
  const savedLanguage =
    localStorage.getItem("ayush-language") || "en";

  setLanguage(savedLanguage);

  // Smooth Navigation
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(
        this.getAttribute("href")
      );

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Automatic Copyright Year
  const year = document.querySelector("footer");

  if (year) {
    year.innerHTML = year.innerHTML.replace(
      "2026",
      new Date().getFullYear()
    );
  }

});
