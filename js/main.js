// Demli Kose Kafe - Basit JavaScript Islemleri

document.addEventListener("DOMContentLoaded", function () {
  // 1) Mobil menu acma / kapama (hamburger menu)
  const menuButonu = document.getElementById("menu-butonu");
  const ustMenu = document.getElementById("ust-menu");

  if (menuButonu && ustMenu) {
    menuButonu.addEventListener("click", function () {
      const acikMi = ustMenu.classList.toggle("acik");
      menuButonu.setAttribute("aria-expanded", acikMi ? "true" : "false");
      menuButonu.textContent = acikMi ? "Kapat" : "Menu";
    });
  }

  // 2) Galeri gorseli buyutme penceresi (Lightbox / Bootstrap Modal)
  const galeriGorselleri = document.querySelectorAll(".galeri-oge img");
  const lightboxModalEl = document.getElementById("gorselModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxBaslik = document.getElementById("gorselModalLabel");

  if (galeriGorselleri.length > 0 && lightboxModalEl && typeof bootstrap !== "undefined") {
    const modalNesnesi = new bootstrap.Modal(lightboxModalEl);

    galeriGorselleri.forEach(function (gorsel) {
      gorsel.addEventListener("click", function () {
        lightboxImg.src = gorsel.getAttribute("src");
        lightboxImg.alt = gorsel.getAttribute("alt");
        lightboxBaslik.textContent = gorsel.getAttribute("alt");
        modalNesnesi.show();
      });
    });
  }

  // 3) Rezervasyon formu basit kontrol ve bilgi mesaji
  const rezervasyonFormu = document.getElementById("rezervasyon-formu");
  const formBilgi = document.getElementById("form-bilgi");

  if (rezervasyonFormu) {
    rezervasyonFormu.addEventListener("submit", function (olay) {
      const telefonInput = document.getElementById("telefon");
      const telefonDeseni = /^05[0-9]{9}$/;

      if (!rezervasyonFormu.checkValidity()) {
        olay.preventDefault();
        if (formBilgi) {
          formBilgi.className = "alert alert-warning mt-3";
          formBilgi.textContent = "Lutfen zorunlu alanlari eksiksiz ve dogru bicimde doldurun.";
        }
        return;
      }

      if (telefonInput && !telefonDeseni.test(telefonInput.value.trim())) {
        olay.preventDefault();
        if (formBilgi) {
          formBilgi.className = "alert alert-warning mt-3";
          formBilgi.textContent = "Telefon numarasi 05XXXXXXXXX biciminde 11 haneli olmalidir.";
        }
        telefonInput.focus();
        return;
      }

      // Yerel dosya acilisinda POST yontemi hata vermesin diye kisa bir onaydan sonra tesekkur sayfasina yonlendirir.
      olay.preventDefault();
      if (formBilgi) {
        formBilgi.className = "alert alert-success mt-3";
        formBilgi.textContent = "Talebiniz alindi, tesekkur sayfasina yonlendiriliyorsunuz...";
      }
      setTimeout(function () {
        window.location.href = "tesekkurler.html";
      }, 600);
    });
  }
});
