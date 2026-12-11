
/* AYUSH GROUP OF INDUSTRIES */

document.addEventListener("DOMContentLoaded", function () {

  // Mobile navigation
  const nav = document.getElementById("nav");
  const menuButton = document.querySelector(".menu-toggle");

  window.toggleMenu = function () {
    if (nav) nav.classList.toggle("show");
  };

  // Close menu after navigation
  document.querySelectorAll(".nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (nav) nav.classList.remove("show");
    });
  });

  // Language switcher
  window.setLanguage = function (language) {

    document.documentElement.lang =
      language === "mr" ? "mr" : "en";

    document.querySelectorAll("[data-en][data-mr]")
      .forEach(function (element) {

        element.textContent =
          language === "mr"
            ? element.getAttribute("data-mr")
            : element.getAttribute("data-en");

      });

    document.querySelectorAll(".language-switch button")
      .forEach(function (button) {
        button.classList.remove("active");
      });

    const selectedButton =
      document.getElementById(
        language === "mr" ? "mrBtn" : "enBtn"
      );

    if (selectedButton) {
      selectedButton.classList.add("active");
    }

    try {
      localStorage.setItem("ayush-language", language);
    } catch (error) {
      console.log("Language preference unavailable.");
    }
  };

  // Restore selected language
  let savedLanguage = "en";

  try {
    savedLanguage =
      localStorage.getItem("ayush-language") || "en";
  } catch (error) {
    savedLanguage = "en";
  }

  window.setLanguage(savedLanguage);

  // Current year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Back to top button
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", function () {
      backToTop.style.display =
        window.scrollY > 300 ? "block" : "none";
    });

    backToTop.style.display = "none";
  }

});
