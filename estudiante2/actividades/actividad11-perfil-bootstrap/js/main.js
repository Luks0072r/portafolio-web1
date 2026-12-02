/* ===== 1. CAMBIAR CONTENIDO (llamada desde onclick en el HTML) ===== */
function cambiarTitulo() {
  const t = document.getElementById("titulo");
  t.textContent = t.textContent === "Ingeniero en Sistemas" ? "Desarrollador Web" : "Ingeniero en Sistemas";
  document.getElementById("lema").innerHTML = "<strong>Disponible</strong> para nuevos proyectos";
}

/* ===== Crear, insertar y eliminar elementos ===== */
function eliminarPadre(boton, selector) {
  boton.closest(selector).remove(); // eliminar
}
function agregarFila(e) {
  e.preventDefault();
  const f = e.target;
  const tr = document.createElement("tr"); // crear
  [f.periodo.value, f.cargo.value, f.empresa.value].forEach(txt => {
    const td = document.createElement("td");
    td.textContent = txt;
    tr.appendChild(td); // insertar
  });
  const td = document.createElement("td");
  const b = document.createElement("button");
  b.className = "btn btn-sm btn-outline-danger";
  b.textContent = "Quitar";
  b.addEventListener("click", () => tr.remove());
  td.appendChild(b); tr.appendChild(td);
  document.querySelector("#tabla tbody").prepend(tr); // al inicio
  f.reset();
}
function agregarProyecto(e) {
  e.preventDefault();
  const f = e.target;
  const col = document.createElement("div");
  col.className = "col-md-4";
  col.innerHTML = `<div class="card h-100"><div class="card-body">
    <h5 class="card-title"></h5><p class="card-text"></p>
    <button class="btn btn-sm btn-danger">Eliminar</button></div></div>`;
  col.querySelector("h5").textContent = f.nombre.value;
  col.querySelector("p").textContent = f.descripcion.value;
  col.querySelector("button").onclick = () => col.remove();
  document.getElementById("lista-proyectos").appendChild(col);
  f.reset();
}
function agregarReferencia(e) {
  e.preventDefault();
  const f = e.target;
  const li = document.createElement("li");
  li.className = "list-group-item";
  li.textContent = `${f.nombre.value} - ${f.cargo.value}: "${f.texto.value}"`;
  document.getElementById("lista-refs").insertAdjacentElement("beforeend", li);
  f.reset();
}

document.addEventListener("DOMContentLoaded", () => {
  const pagina = document.body.dataset.page;

  /* ===== 2. MODIFICAR ESTILOS CSS + 3. CLASES (addEventListener) ===== */
  const btnTema = document.getElementById("btnTema");
  if (btnTema) btnTema.addEventListener("click", () => document.body.classList.toggle("oscuro"));

  /* ===== Eventos con propiedad (on...) + estilos ===== */
  const foto = document.getElementById("foto");
  if (foto) {
    foto.onmouseover = () => { foto.style.borderColor = "#c0392b"; foto.style.transform = "scale(1.05)"; };
    foto.onmouseout = () => { foto.style.borderColor = ""; foto.style.transform = ""; };
  }

  /* ===== 4. ATRIBUTOS ===== */
  const btnAttr = document.getElementById("btnAttr");
  if (btnAttr) btnAttr.addEventListener("click", () => {
    const enlace = document.getElementById("enlaceCorreo");
    const salida = document.getElementById("infoAttr");
    const alt = foto.getAttribute("alt");                 // consultar
    foto.setAttribute("title", "Foto de perfil");         // modificar / crear
    enlace.setAttribute("target", "_blank");
    const tiene = enlace.hasAttribute("target");          // verificar
    salida.textContent = `alt="${alt}", target presente: ${tiene}, href="${enlace.getAttribute("href")}"`;
    enlace.removeAttribute("class");                      // quitar
  });

  /* ===== Clases: add / remove / contains en la lista de habilidades ===== */
  document.querySelectorAll(".habilidad").forEach(li => {
    li.addEventListener("click", () => {
      if (li.classList.contains("destacado")) li.classList.remove("destacado");
      else li.classList.add("destacado");
    });
  });

  /* ===== Estilos: barras de progreso ===== */
  document.querySelectorAll(".progress-bar").forEach(b => {
    b.style.width = b.dataset.valor + "%";
    b.textContent = b.dataset.valor + "%";
  });

  /* ===== Mostrar/ocultar con classList ===== */
  const btnMas = document.getElementById("btnMas");
  if (btnMas) btnMas.addEventListener("click", () => {
    const d = document.getElementById("detalle");
    d.classList.toggle("oculto");
    btnMas.textContent = d.classList.contains("oculto") ? "Ver más" : "Ver menos";
  });

  /* ===== Formularios (crear elementos) ===== */
  const forms = { "form-exp": agregarFila, "form-proy": agregarProyecto, "form-ref": agregarReferencia };
  Object.entries(forms).forEach(([id, fn]) => {
    const f = document.getElementById(id);
    if (f) f.addEventListener("submit", fn);
  });

  /* Evento de teclado: contador de caracteres */
  const campo = document.getElementById("texto");
  if (campo) campo.addEventListener("keyup", () => {
    document.getElementById("contador").textContent = campo.value.length + " caracteres";
  });
});
