(function () {
  // Yıl
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobil menü
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("is-open");
    });
  }

  // Smooth scroll (tarayıcı zaten scroll-behavior: smooth kullanıyor; link tıklanınca menü kapanır)
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function () {
      if (links) links.classList.remove("is-open");
    });
  });
})();
