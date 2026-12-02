/* Portada: cifras de cada integrante y totales del grupo a partir de sus datos.js. */
(function () {
  var P = window.PORTAFOLIO || {};

  function contar(est) {
    var acts = (est && est.actividades) || [];
    var sitios = acts.filter(function (a) { return a.tipo === "sitio"; }).length;
    return { total: acts.length, sitios: sitios, otros: acts.length - sitios };
  }

  function cifras(id, est) {
    var el = document.getElementById(id);
    if (!el) return;
    if (!est) {
      el.innerHTML = '<span class="cifra">Página en preparación</span>';
      return;
    }
    var c = contar(est);
    el.innerHTML =
      '<span class="cifra">' + c.total + (c.total === 1 ? " actividad" : " actividades") + "</span>" +
      '<span class="cifra">' + c.sitios + (c.sitios === 1 ? " sitio web" : " sitios web") + "</span>" +
      (c.otros ? '<span class="cifra">' + c.otros + " documentos y evidencias</span>" : "");
  }

  document.addEventListener("DOMContentLoaded", function () {
    cifras("cifras1", P.estudiante1);
    cifras("cifras2", P.estudiante2);

    var a = contar(P.estudiante1), b = contar(P.estudiante2);
    var recibo = document.getElementById("reciboGrupo");
    if (recibo) {
      recibo.innerHTML =
        "<h3>Totales del grupo</h3>" +
        '<p class="mono" style="margin:0 0 .6rem">Desarrollo Web I · agosto a diciembre 2026</p>' +
        '<div class="linea"><span>Lucas Castedo</span><strong>' + a.total + "</strong></div>" +
        '<div class="linea"><span>Enrique Rodríguez</span><strong>' + b.total + "</strong></div>" +
        '<div class="linea"><span>Sitios web publicados</span><strong>' + (a.sitios + b.sitios) + "</strong></div>" +
        '<div class="total"><span>TOTAL</span><span>' + (a.total + b.total) + " actividades</span></div>" +
        '<p class="recibo-pie">Gracias por su visita · vuelva pronto</p>';
    }
  });
})();
