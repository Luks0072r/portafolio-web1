/* Funciones compartidas: tema claro/oscuro y animación al hacer scroll. */
(function () {
  var raiz = document.documentElement;

  function leerTema() {
    try { return localStorage.getItem("pw1-tema"); } catch (e) { return null; }
  }
  function guardarTema(valor) {
    try { localStorage.setItem("pw1-tema", valor); } catch (e) { /* sin almacenamiento */ }
  }
  function aplicarTema(valor) {
    raiz.setAttribute("data-tema", valor);
    var boton = document.getElementById("botonTema");
    if (boton) {
      boton.innerHTML = valor === "oscuro" ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
      boton.setAttribute("aria-label", valor === "oscuro" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    }
  }

  var guardado = leerTema();
  var prefiereOscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  aplicarTema(guardado || (prefiereOscuro ? "oscuro" : "claro"));

  document.addEventListener("DOMContentLoaded", function () {
    aplicarTema(raiz.getAttribute("data-tema"));
    var boton = document.getElementById("botonTema");
    if (boton) {
      boton.addEventListener("click", function () {
        var nuevo = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
        aplicarTema(nuevo);
        guardarTema(nuevo);
      });
    }
    var anio = document.getElementById("anio");
    if (anio) anio.textContent = new Date().getFullYear();
    window.PW1.observarRevelar(document);
  });

  window.PW1 = window.PW1 || {};
  window.PW1.observarRevelar = function (contexto) {
    var elementos = contexto.querySelectorAll(".revelar:not(.visible)");
    var sinMovimiento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || sinMovimiento) {
      elementos.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          obs.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });
    elementos.forEach(function (el) { obs.observe(el); });
  };

  window.PW1.UNIDADES = {
    1: { nombre: "Fundamentos de la web", corto: "Internet, hosting y servidores" },
    2: { nombre: "HTML y CSS", corto: "Estructura, formularios y estilos" },
    3: { nombre: "Bootstrap", corto: "Componentes, grillas y sitios adaptables" },
    4: { nombre: "JavaScript", corto: "Lógica y manipulación del DOM" },
    5: { nombre: "Git y GitHub", corto: "Control de versiones y trabajo en equipo" }
  };
})();
