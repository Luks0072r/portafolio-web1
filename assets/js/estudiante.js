/* Arma la página de un estudiante a partir de su archivo js/datos.js. */
(function () {
  var clave = document.body.getAttribute("data-estudiante");
  var datos = (window.PORTAFOLIO || {})[clave];
  var UNIDADES = window.PW1.UNIDADES;
  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];
  var TIPOS = { sitio: "Sitio web", documento: "Documento", evidencia: "Evidencia", enlace: "Enlace" };

  function $(sel) { return document.querySelector(sel); }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fecha(f) {
    var p = f.split("-");
    return parseInt(p[2], 10) + " " + MESES[parseInt(p[1], 10) - 1] + " " + p[0];
  }
  function dos(n) { return n < 10 ? "0" + n : String(n); }
  function esExterno(url) { return /^https?:\/\//.test(url); }
  function quitarTildes(t) { return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

  if (!datos) {
    var zona = $("#listaActividades");
    if (zona) zona.innerHTML = '<div class="bru vacio"><h3>Todavía no hay actividades</h3><p>Llena el archivo <code>js/datos.js</code> para que aparezcan aquí.</p></div>';
    return;
  }

  var acts = datos.actividades.slice().sort(function (a, b) { return a.num - b.num; });
  var estado = { unidad: "todas", texto: "" };

  /* ---------- Cabecera ---------- */
  function pintarCabecera() {
    var porUnidad = {};
    acts.forEach(function (a) { porUnidad[a.unidad] = (porUnidad[a.unidad] || 0) + 1; });
    var max = Math.max.apply(null, Object.keys(porUnidad).map(function (k) { return porUnidad[k]; }).concat([1]));
    var sitios = acts.filter(function (a) { return a.tipo === "sitio"; }).length;
    var docs = acts.filter(function (a) { return a.tipo === "documento"; }).length;
    var evid = acts.length - sitios - docs;

    var recibo = $("#recibo");
    if (recibo) {
      var primera = acts.length ? fecha(acts[0].fecha) : "-";
      var ultima = acts.length ? fecha(acts[acts.length - 1].fecha) : "-";
      recibo.innerHTML =
        '<h3>Resumen del semestre</h3>' +
        '<p class="mono" style="margin:0 0 .6rem">' + esc(primera) + " → " + esc(ultima) + "</p>" +
        '<div class="linea"><span>Sitios web</span><strong>' + sitios + "</strong></div>" +
        '<div class="linea"><span>Documentos</span><strong>' + docs + "</strong></div>" +
        '<div class="linea"><span>Evidencias</span><strong>' + evid + "</strong></div>" +
        '<div class="total"><span>TOTAL</span><span>' + acts.length + " actividades</span></div>" +
        '<div class="barras-unidad" aria-label="Actividades por unidad">' +
        Object.keys(UNIDADES).map(function (u) {
          var n = porUnidad[u] || 0;
          return '<div class="barra-unidad"><span>U' + u + '</span><span class="riel"><span class="relleno" data-ancho="' + Math.round((n / max) * 100) + '"></span></span><span>' + n + "</span></div>";
        }).join("") +
        "</div>";
      setTimeout(function () {
        document.querySelectorAll(".relleno").forEach(function (r) { r.style.width = r.getAttribute("data-ancho") + "%"; });
      }, 250);
    }
  }

  /* ---------- Filtros ---------- */
  function pintarFiltros() {
    var cont = $("#filtros");
    var html = '<button type="button" class="filtro" data-unidad="todas" aria-pressed="true">Todas <span class="cuenta">' + acts.length + "</span></button>";
    Object.keys(UNIDADES).forEach(function (u) {
      var n = acts.filter(function (a) { return String(a.unidad) === u; }).length;
      if (!n) return;
      html += '<button type="button" class="filtro" data-unidad="' + u + '" aria-pressed="false">U' + u + " · " + esc(UNIDADES[u].nombre) + ' <span class="cuenta">' + n + "</span></button>";
    });
    cont.innerHTML = html;
    cont.addEventListener("click", function (e) {
      var b = e.target.closest(".filtro");
      if (!b) return;
      estado.unidad = b.getAttribute("data-unidad");
      cont.querySelectorAll(".filtro").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      pintarLista();
    });
    $("#buscar").addEventListener("input", function (e) {
      estado.texto = quitarTildes(e.target.value.trim());
      pintarLista();
    });
  }

  function filtradas() {
    return acts.filter(function (a) {
      if (estado.unidad !== "todas" && String(a.unidad) !== estado.unidad) return false;
      if (!estado.texto) return true;
      var todo = quitarTildes([a.titulo, a.descripcion, (a.tecnologias || []).join(" "), UNIDADES[a.unidad].nombre].join(" "));
      return todo.indexOf(estado.texto) !== -1;
    });
  }

  /* ---------- Tarjetas ---------- */
  function tarjeta(a) {
    return '<article class="bru actividad revelar" id="act-' + a.num + '">' +
      '<div class="actividad-cinta"><span class="numero">#' + dos(a.num) + '</span><span>U' + a.unidad + " · " + esc(fecha(a.fecha)) + "</span></div>" +
      '<button type="button" class="actividad-foto" data-visor="' + esc(a.captura) + '" aria-label="Ampliar captura de ' + esc(a.titulo) + '">' +
      '<img src="' + esc(a.captura) + '" alt="Captura de la actividad ' + esc(a.titulo) + '" loading="lazy" width="1280" height="800">' +
      '<span class="etiqueta tipo">' + esc(TIPOS[a.tipo] || a.tipo) + "</span></button>" +
      '<div class="actividad-cuerpo">' +
      "<h4>" + esc(a.titulo) + "</h4>" +
      "<p>" + esc(a.descripcion) + "</p>" +
      '<div class="chips">' + (a.tecnologias || []).map(function (t) { return '<span class="etiqueta">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<div class="actividad-acciones">' +
      '<a class="boton chico" href="' + esc(a.vista) + '" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Vista previa</a>' +
      '<button type="button" class="boton chico secundario" data-detalle="' + a.num + '"><i class="bi bi-layout-text-window-reverse"></i> Detalles</button>' +
      "</div></div></article>";
  }

  function pintarLista() {
    var lista = filtradas();
    var cont = $("#listaActividades");
    $("#resultadoInfo").textContent = lista.length === acts.length
      ? "Mostrando las " + acts.length + " actividades, ordenadas por fecha."
      : "Mostrando " + lista.length + " de " + acts.length + " actividades.";
    if (!lista.length) {
      cont.innerHTML = '<div class="bru vacio"><h3>Nada por aquí</h3><p>Prueba con otra palabra o elige «Todas».</p></div>';
      return;
    }
    var html = "";
    Object.keys(UNIDADES).forEach(function (u) {
      var grupo = lista.filter(function (a) { return String(a.unidad) === u; });
      if (!grupo.length) return;
      html += '<section class="bloque-unidad" aria-labelledby="u' + u + '">' +
        '<h3 id="u' + u + '"><span>U' + u + "</span> " + esc(UNIDADES[u].nombre) + "</h3>" +
        '<div class="grilla-actividades">' + grupo.map(tarjeta).join("") + "</div></section>";
    });
    cont.innerHTML = html;
    window.PW1.observarRevelar(cont);
  }

  /* ---------- Modal de detalles ---------- */
  var modalDetalle, modalVisor;
  function abrirDetalle(num) {
    var a = acts.filter(function (x) { return x.num === num; })[0];
    if (!a) return;
    $("#detalleTitulo").textContent = "#" + dos(a.num) + " · " + a.titulo;
    var extras = (a.extras || []).map(function (x) {
      return '<a class="boton chico p3" href="' + esc(x.url) + '" target="_blank" rel="noopener"><i class="bi bi-link-45deg"></i> ' + esc(x.texto) + "</a>";
    }).join(" ");
    var galeria = (a.galeria || []).map(function (g, i) {
      return '<button type="button" data-visor="' + esc(g) + '" aria-label="Ver imagen ' + (i + 1) + '"><img src="' + esc(g) + '" alt="Imagen ' + (i + 1) + " de " + esc(a.titulo) + '" loading="lazy"></button>';
    }).join("");
    $("#detalleCuerpo").innerHTML =
      '<div class="row g-4">' +
      '<div class="col-lg-4">' +
      '<p class="mono" style="margin:0 0 .5rem">U' + a.unidad + " · " + esc(UNIDADES[a.unidad].nombre) + " · " + esc(fecha(a.fecha)) + "</p>" +
      "<p>" + esc(a.descripcion) + "</p>" +
      (a.detalle && a.detalle.length ? '<ul class="lista-detalle">' + a.detalle.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
      '<div class="chips mb-3">' + (a.tecnologias || []).map(function (t) { return '<span class="etiqueta">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<p class="mono" style="margin:0 0 .5rem">Carpeta: ' + esc(a.carpeta) + "</p>" +
      (galeria ? '<p style="margin:.8rem 0 .4rem;font-weight:700">Imágenes entregadas</p><div class="galeria">' + galeria + "</div>" : "") +
      "</div>" +
      '<div class="col-lg-8"><div class="marco-vista"><div class="marco-barra"><i class="bi bi-eye"></i> Vista previa en vivo</div>' +
      '<iframe src="' + esc(a.vista) + '" title="Vista previa de ' + esc(a.titulo) + '" loading="lazy"></iframe></div></div>' +
      "</div>";
    $("#detallePie").innerHTML =
      '<a class="boton" href="' + esc(a.vista) + '" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Abrir en pestaña nueva</a> ' + extras;
    modalDetalle.show();
  }

  function abrirVisor(src) {
    $("#visorImg").src = src;
    modalVisor.show();
  }

  /* ---------- Modo presentación ---------- */
  var pres = { i: 0, lista: [] };
  function pintarDiapo() {
    var a = pres.lista[pres.i];
    var cuerpo = $("#presCuerpo");
    cuerpo.classList.remove("pres-entrar");
    void cuerpo.offsetWidth;
    cuerpo.classList.add("pres-entrar");
    $("#presInfo").innerHTML =
      '<span class="numero-grande">' + dos(a.num) + "</span>" +
      '<p class="mono" style="margin:0">U' + a.unidad + " · " + esc(UNIDADES[a.unidad].nombre) + " · " + esc(fecha(a.fecha)) + "</p>" +
      "<h2>" + esc(a.titulo) + "</h2>" +
      "<p>" + esc(a.descripcion) + "</p>" +
      '<div class="chips">' + (a.tecnologias || []).map(function (t) { return '<span class="etiqueta">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<a class="boton chico" style="align-self:flex-start" href="' + esc(a.vista) + '" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Abrir aparte</a>';
    $("#presFrame").src = a.vista;
    $("#presFrame").title = "Vista de " + a.titulo;
    $("#presRuta").textContent = a.vista;
    $("#presContador").textContent = (pres.i + 1) + " / " + pres.lista.length;
    $("#presProgreso").style.width = ((pres.i + 1) / pres.lista.length * 100) + "%";
  }
  function abrirPresentacion() {
    pres.lista = filtradas();
    if (!pres.lista.length) pres.lista = acts;
    pres.i = 0;
    $("#presentacion").classList.add("abierta");
    document.body.style.overflow = "hidden";
    pintarDiapo();
    $("#presSiguiente").focus();
  }
  function cerrarPresentacion() {
    $("#presentacion").classList.remove("abierta");
    $("#presFrame").src = "about:blank";
    document.body.style.overflow = "";
    $("#botonPresentar").focus();
  }
  function mover(paso) {
    pres.i = (pres.i + paso + pres.lista.length) % pres.lista.length;
    pintarDiapo();
  }

  /* ---------- Inicio ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    modalDetalle = new bootstrap.Modal("#modalDetalle");
    modalVisor = new bootstrap.Modal("#modalVisor");
    document.getElementById("modalDetalle").addEventListener("hidden.bs.modal", function () {
      var f = document.querySelector("#detalleCuerpo iframe");
      if (f) f.src = "about:blank";
    });

    pintarCabecera();
    pintarFiltros();
    pintarLista();

    document.addEventListener("click", function (e) {
      var d = e.target.closest("[data-detalle]");
      if (d) { abrirDetalle(parseInt(d.getAttribute("data-detalle"), 10)); return; }
      var v = e.target.closest("[data-visor]");
      if (v) { abrirVisor(v.getAttribute("data-visor")); }
    });

    $("#botonPresentar").addEventListener("click", abrirPresentacion);
    $("#presCerrar").addEventListener("click", cerrarPresentacion);
    $("#presAnterior").addEventListener("click", function () { mover(-1); });
    $("#presSiguiente").addEventListener("click", function () { mover(1); });
    document.addEventListener("keydown", function (e) {
      if (!$("#presentacion").classList.contains("abierta")) return;
      if (e.key === "ArrowRight") mover(1);
      else if (e.key === "ArrowLeft") mover(-1);
      else if (e.key === "Escape") cerrarPresentacion();
    });

    if (location.hash && /^#act-\d+$/.test(location.hash)) {
      var el = document.querySelector(location.hash);
      if (el) el.scrollIntoView();
    }
  });
})();
