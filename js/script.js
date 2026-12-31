// Contacto - formulario para enviar email
(function () {
  emailjs.init("ud-FQw6PDoE2yXAxt"); // aquí va tu Public Key de EmailJS
})();

document
  .getElementById("form-contacto")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Generar fecha y hora en el idioma actual
    const ahora = new Date();
    const locale = currentLanguage === "es" ? "es-ES" : "en-US";
    document.getElementById("time").value = new Intl.DateTimeFormat(locale, {
      weekday: "long", // día de la semana
      year: "numeric", // año completo
      month: "long", // mes en texto
      day: "numeric", // día del mes
      hour: "2-digit", // hora con dos dígitos
      minute: "2-digit", // minutos con dos dígitos
    }).format(ahora);

    const btnEnviar = document.getElementById("btn-enviar");
    btnEnviar.disabled = true;

    emailjs.sendForm("cv_adrianromero", "template_anxrjcu", this).then(
      () => {
        Swal.fire({
          icon: "success",
          title: translations[currentLanguage]["contacto-exito-titulo"],
          text: translations[currentLanguage]["contacto-exito-texto"],
          confirmButtonColor: "#fdd835",
        });
        this.reset();
      },
      (error) => {
        Swal.fire({
          icon: "error",
          title: translations[currentLanguage]["contacto-error-titulo"],
          html: translations[currentLanguage]["contacto-error-texto"],
          confirmButtonColor: "#fdd835",
        });
        console.error("EmailJS error:", error);
      }
    ).finally(() => {
      btnEnviar.disabled = false;
    });
  });

// Cerrar menú hamburguesa al hacer click en cualquier enlace
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", function () {
    const navbarCollapse = document.getElementById("navbarNav");
    if (navbarCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

// Sistema de idiomas
let currentLanguage = localStorage.getItem("lang") || "es";

function toggleLanguage() {
  currentLanguage = currentLanguage === "es" ? "en" : "es";
  localStorage.setItem("lang", currentLanguage);
  document.getElementById("current-lang").textContent =
    currentLanguage === "es" ? "Es" : "En";
  document.documentElement.lang = currentLanguage;
  translatePage();
}

function translatePage() {
  const elements = document.querySelectorAll("[data-lang]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-lang");
    if (translations[currentLanguage][key]) {
      // Usar innerHTML en lugar de textContent para permitir HTML
      el.innerHTML = translations[currentLanguage][key];
    }
  });

  // El CV se descarga en el idioma de la web
  document.getElementById("cv-link").href =
    currentLanguage === "es"
      ? "assets/CV-Adrian-Romero-Zamora.pdf"
      : "assets/CV-Adrian-Romero-Zamora-EN.pdf";
}

// Aplicar idioma guardado al cargar la página
document.getElementById("current-lang").textContent =
  currentLanguage === "es" ? "Es" : "En";
document.documentElement.lang = currentLanguage;
translatePage();
