/* AYUSH GROUP OF INDUSTRIES — site interactions */
document.addEventListener("DOMContentLoaded", function () {
  const nav = document.getElementById("nav");
  const menuButton = document.querySelector(".menu-toggle");

  window.toggleMenu = function () {
    if (!nav) return;
    const isOpen = nav.classList.toggle("show");
    if (menuButton) menuButton.setAttribute("aria-expanded", String(isOpen));
  };

  document.querySelectorAll(".nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (nav) nav.classList.remove("show");
      if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    });
  });

  window.setLanguage = function (language) {
    const selectedLanguage = language === "mr" ? "mr" : "en";
    document.documentElement.lang = selectedLanguage;
    document.querySelectorAll("[data-en][data-mr]").forEach(function (element) {
      element.textContent = element.getAttribute(selectedLanguage === "mr" ? "data-mr" : "data-en");
    });
    document.querySelectorAll(".language-switch button").forEach(function (button) {
      button.classList.toggle("active", button.id === (selectedLanguage === "mr" ? "mrBtn" : "enBtn"));
    });
    try { localStorage.setItem("ayush-language", selectedLanguage); } catch (error) {}
  };

  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("ayush-language") || "en"; } catch (error) {}
  window.setLanguage(savedLanguage);

  const enquiryForm = document.getElementById("enquiryForm");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;
      const data = new FormData(enquiryForm);
      const subject = encodeURIComponent(String(data.get("subject") || "Business Enquiry"));
      const body = encodeURIComponent("Name: " + data.get("name") + "\\nEmail: " + data.get("email") + "\\n\\nMessage:\\n" + data.get("message"));
      window.location.href = "mailto:aayushgroupofindustries@gmail.com?subject=" + subject + "&body=" + body;
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const updateButton = function () {
      backToTop.style.display = window.scrollY > 300 ? "block" : "none";
    };
    window.addEventListener("scroll", updateButton, { passive: true });
    updateButton();
  }
});
