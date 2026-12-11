
// AYUSH GROUP OF INDUSTRIES
// Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // Smooth navigation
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

  // Footer current year
  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML = footer.innerHTML.replace(
      "2026",
      new Date().getFullYear()
    );
  }

});
