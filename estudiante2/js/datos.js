/* Datos del portafolio de Enrique Leonel Rodríguez Farfán.
   Cada objeto es una actividad; la página se arma sola a partir de esta lista. */
window.PORTAFOLIO = window.PORTAFOLIO || {};
window.PORTAFOLIO.estudiante2 = {
  nombre: "Enrique Leonel Rodríguez Farfán",
  corto: "Enrique",
  github: "enriquenova21",
  paleta: "lima",
  frase: "De las primeras etiquetas HTML a un sitio colaborativo con ramas, commits y JavaScript.",
  actividades: [
    {
      num: 1, unidad: 1, tipo: "documento", fecha: "2026-08-13",
      titulo: "Internet y web",
      tecnologias: ["DNS", "nslookup", "Investigación"],
      descripcion: "Quince sitios conocidos con su dominio y la IP que devuelve nslookup, más la diferencia entre una página web y un sistema web.",
      detalle: [
        "Se consultó con nslookup la IP de sitios como Google, YouTube, Wikipedia o Netflix.",
        "Cada sitio va con su dominio y la dirección numérica que resuelve el DNS.",
        "Se explicó el papel del cliente, del servidor y del DNS en una petición."
      ],
      carpeta: "actividades/actividad01-internet-web/",
      vista: "actividades/actividad01-internet-web/index.html",
      captura: "img/capturas/actividad01.jpg"
    },
    {
      num: 2, unidad: 1, tipo: "documento", fecha: "2026-08-14",
      titulo: "Tipos de hosting",
      tecnologias: ["Hosting", "Informe", "Infografía"],
      descripcion: "Informe que compara el hosting compartido con el dedicado: concepto, características, ventajas, desventajas y precios de referencia.",
      detalle: [
        "Trabajo de investigación sobre dónde vive un sitio web.",
        "Incluye dos infografías comparativas, una por cada tipo de hosting.",
        "Cierra con una guía rápida para elegir según el tamaño del proyecto."
      ],
      carpeta: "actividades/actividad02-tipos-hosting/",
      vista: "actividades/actividad02-tipos-hosting/index.html",
      captura: "img/capturas/actividad02.jpg"
    },
    {
      num: 3, unidad: 1, tipo: "documento", fecha: "2026-08-24",
      titulo: "Servidores de base de datos",
      tecnologias: ["Servidores", "SQL", "MySQL"],
      descripcion: "Investigación sobre el servidor de base de datos: qué es, protocolos con los que trabaja (TCP/IP, ODBC, JDBC, TDS), propiedades ACID y guía para instalar MySQL Server.",
      detalle: [
        "Explica el modelo cliente-servidor y las propiedades ACID.",
        "Compara los gestores más usados: MySQL, MariaDB, PostgreSQL, SQL Server y Oracle.",
        "Incluye una guía rápida de instalación de MySQL Server."
      ],
      carpeta: "actividades/actividad03-servidores/",
      vista: "actividades/actividad03-servidores/index.html",
      captura: "img/capturas/actividad03.jpg"
    },
    {
      num: 4, unidad: 2, tipo: "sitio", fecha: "2026-09-11",
      titulo: "Formulario dentro de una tabla",
      tecnologias: ["HTML", "Formularios", "Tablas"],
      descripcion: "Formulario de datos armado dentro de una tabla de dos columnas, con nombre, contraseña, correo, edad, fecha, una lista de universidades y botones Reset y Submit.",
      detalle: [
        "Cada campo ocupa una fila: etiqueta a la izquierda y control a la derecha.",
        "Se usaron inputs de texto, password, email, number, date, radio y select.",
        "El formulario valida los campos obligatorios antes de enviar."
      ],
      carpeta: "actividades/actividad04-tablas-formularios/",
      vista: "actividades/actividad04-tablas-formularios/index.html",
      captura: "img/capturas/actividad04.jpg"
    },
    {
      num: 5, unidad: 2, tipo: "sitio", fecha: "2026-09-14",
      titulo: "Reglas CSS con chistes",
      tecnologias: ["HTML", "CSS", "Selectores"],
      descripcion: "Página de chistes de programadores para practicar CSS en la etiqueta style y selectores por etiqueta, por id y por clase.",
      detalle: [
        "El CSS vive dentro del mismo archivo, en la etiqueta style.",
        "Cada chiste usa un selector distinto para comparar prioridades.",
        "El remate se descubre con el elemento details, sin JavaScript."
      ],
      carpeta: "actividades/actividad05-css-style/",
      vista: "actividades/actividad05-css-style/index.html",
      captura: "img/capturas/actividad05.jpg"
    },
    {
      num: 6, unidad: 2, tipo: "sitio", fecha: "2026-09-17",
      titulo: "CSS en un archivo externo",
      tecnologias: ["HTML", "CSS externo"],
      descripcion: "Página que explica cómo enlazar una hoja de estilos con la etiqueta link y lo aplica a una biografía de Simón Bolívar con una lista de sus logros.",
      detalle: [
        "El HTML queda limpio y todo el diseño se mueve a estilos.css.",
        "Se practicaron clases, colores, tipografía y espaciado.",
        "La página muestra la diferencia entre estilo en línea y hoja externa."
      ],
      carpeta: "actividades/actividad06-css-externo/",
      vista: "actividades/actividad06-css-externo/index.html",
      captura: "img/capturas/actividad06.jpg"
    },
    {
      num: 7, unidad: 2, tipo: "sitio", fecha: "2026-09-18",
      titulo: "Modelo de cajas",
      tecnologias: ["HTML", "CSS", "Box model"],
      descripcion: "Tres cajas con distintos márgenes, rellenos y bordes, más una caja en posición absoluta, para entender cómo se calcula el tamaño en CSS.",
      detalle: [
        "Cada caja muestra contenido, padding, border y margin con colores distintos.",
        "Los controles permiten cambiar margen y relleno en vivo.",
        "Una cuarta caja usa position: absolute para salir del flujo normal."
      ],
      carpeta: "actividades/actividad07-modelo-cajas/",
      vista: "actividades/actividad07-modelo-cajas/index.html",
      captura: "img/capturas/actividad07.jpg"
    },
    {
      num: 8, unidad: 3, tipo: "sitio", fecha: "2026-10-08",
      titulo: "Componentes de Bootstrap",
      tecnologias: ["HTML", "Bootstrap 5"],
      descripcion: "Barra de navegación con menú desplegable y buscador, y una fila de botones para comparar un botón sin Bootstrap con los estilos btn del framework.",
      detalle: [
        "Se enlazó Bootstrap en local, sin depender de internet.",
        "El menú desplegable y el buscador usan componentes navbar y dropdown.",
        "Los botones comparan estilos propios contra btn-primary, btn-success y btn-outline.",
        "Al final se muestra una alerta y un badge de Bootstrap."
      ],
      carpeta: "actividades/actividad08-bootstrap-componentes/",
      vista: "actividades/actividad08-bootstrap-componentes/index.html",
      captura: "img/capturas/actividad08.jpg"
    },
    {
      num: 9, unidad: 3, tipo: "sitio", fecha: "2026-10-09",
      titulo: "Grillas: maqueta de blog",
      tecnologias: ["HTML", "Grid de Bootstrap"],
      descripcion: "Práctica de filas y columnas (row y col) que termina en la maqueta de un blog sobre el sistema solar, con menú, texto, lista de planetas y pie.",
      detalle: [
        "Se probaron columnas de 12, 6, 4 y 3 unidades.",
        "El blog usa un menú lateral, una entrada principal y una barra de datos.",
        "El diseño se adapta a móvil con las clases col-md y col-lg."
      ],
      carpeta: "actividades/actividad09-bootstrap-grillas/",
      vista: "actividades/actividad09-bootstrap-grillas/index.html",
      captura: "img/capturas/actividad09.jpg"
    },
    {
      num: 10, unidad: 3, tipo: "sitio", fecha: "2026-10-12",
      titulo: "Álbum «Sabores de Santa Cruz»",
      tecnologias: ["Bootstrap local", "Tarjetas", "Modal"],
      descripcion: "Álbum de comida típica cruceña con tarjetas, imágenes uniformes y ventanas modales: majadito, sopa de maní, locro, cuñapé, sonso y más.",
      detalle: [
        "Proyecto hecho con Bootstrap 5.3 descargado en local.",
        "Cada tarjeta abre un modal con el nombre y una descripción corta del plato.",
        "Las fotos mantienen el mismo tamaño con object-fit: cover."
      ],
      carpeta: "actividades/actividad10-album-sabores/",
      vista: "actividades/actividad10-album-sabores/index.html",
      captura: "img/capturas/actividad10.jpg",
      galeria: [
        "actividades/actividad10-album-sabores/img/majadito.png",
        "actividades/actividad10-album-sabores/img/sopa-mani.png",
        "actividades/actividad10-album-sabores/img/Cunape.png"
      ]
    },
    {
      num: 11, unidad: 3, tipo: "sitio", fecha: "2026-10-16",
      titulo: "Perfil personal con Bootstrap",
      tecnologias: ["Bootstrap", "JavaScript", "Navegación"],
      descripcion: "Sitio de perfil con seis páginas: datos personales, perfil, experiencia, formación, proyectos y referencias, con modo oscuro y barras de habilidad animadas.",
      detalle: [
        "Menú de navegación compartido entre todas las páginas.",
        "JavaScript cambia el título, el tema y muestra los atributos del perfil.",
        "Las barras de progreso se llenan al cargar la página."
      ],
      carpeta: "actividades/actividad11-perfil-bootstrap/",
      vista: "actividades/actividad11-perfil-bootstrap/index.html",
      captura: "img/capturas/actividad11.jpg",
      extras: [
        { texto: "Perfil profesional", url: "actividades/actividad11-perfil-bootstrap/perfil.html" },
        { texto: "Proyectos", url: "actividades/actividad11-perfil-bootstrap/proyectos.html" }
      ]
    },
    {
      num: 12, unidad: 4, tipo: "evidencia", fecha: "2026-10-29",
      titulo: "Netacad: JavaScript Essentials 1",
      tecnologias: ["JavaScript", "Cisco Netacad"],
      descripcion: "Avance del curso JavaScript Essentials 1 de Cisco Networking Academy: examen del módulo 2 (variables, tipos de datos y conversiones) aprobado con 75 %.",
      detalle: [
        "Se completaron las prácticas de variables, operadores y tipos de datos.",
        "El examen del módulo 2 se aprobó con 75 sobre 100.",
        "Incluye un cuestionario de repaso con preguntas del curso."
      ],
      carpeta: "actividades/actividad12-netacad-javascript/",
      vista: "actividades/actividad12-netacad-javascript/index.html",
      captura: "img/capturas/actividad12.jpg",
      extras: [{ texto: "Cisco Networking Academy", url: "https://www.netacad.com/" }],
      galeria: [
        "actividades/actividad12-netacad-javascript/img/modulo2-75.svg",
        "actividades/actividad12-netacad-javascript/img/progreso-curso.svg"
      ]
    },
    {
      num: 13, unidad: 5, tipo: "evidencia", fecha: "2026-11-16",
      titulo: "Cuentas en GitLab y GitHub",
      tecnologias: ["Git", "GitLab", "GitHub"],
      descripcion: "Creación de cuentas en GitLab y GitHub, los dos sitios más usados para el control de versiones, con el perfil de GitHub y los pasos de registro.",
      detalle: [
        "Se registró la cuenta de GitHub @enriquenova21 y una cuenta en GitLab.",
        "Se configuraron nombre y correo en Git con git config.",
        "Se practicó el primer repositorio y el primer push."
      ],
      carpeta: "actividades/actividad13-control-versiones/",
      vista: "actividades/actividad13-control-versiones/index.html",
      captura: "img/capturas/actividad13.jpg",
      extras: [{ texto: "Perfil de GitHub", url: "https://github.com/enriquenova21" }],
      galeria: [
        "actividades/actividad13-control-versiones/img/perfil-github.svg",
        "actividades/actividad13-control-versiones/img/perfil-gitlab.svg"
      ]
    },
    {
      num: 14, unidad: 5, tipo: "sitio", fecha: "2026-11-20",
      titulo: "Guía de Git y GitHub con IA",
      tecnologias: ["HTML", "CSS", "JavaScript", "Git"],
      descripcion: "Guía de Git paso a paso con barra de avance, buscador de comandos, prompts para consultar a una IA y errores frecuentes: instalación, flujo básico, ramas, conflictos y pull requests.",
      detalle: [
        "Proyecto de manipulación del DOM subido a un repositorio público.",
        "El avance de los pasos se guarda en el navegador con localStorage.",
        "El buscador filtra los comandos por categoría y por texto.",
        "Incluye una sección con prompts para pedir ayuda a una IA sin copiar comandos a ciegas."
      ],
      carpeta: "actividades/actividad14-guia-git/",
      vista: "actividades/actividad14-guia-git/index.html",
      captura: "img/capturas/actividad14.jpg",
      extras: [{ texto: "Repositorio en GitHub", url: "https://github.com/enriquenova21/guia-git-github" }],
      galeria: [
        "actividades/actividad14-guia-git/img/repositorio-github.svg",
        "actividades/actividad14-guia-git/img/comandos-git.svg"
      ]
    },
    {
      num: 15, unidad: 5, tipo: "sitio", fecha: "2026-11-23",
      titulo: "Aurora Servicios (trabajo colaborativo)",
      tecnologias: ["HTML", "CSS", "JavaScript", "Ramas Git"],
      descripcion: "Sitio en pareja con dos servicios. Enrique hizo la página principal y la barbería, con selección de servicios, total, duración y confirmación de la reserva.",
      detalle: [
        "Repositorio compartido con Lucas Castedo; cada uno trabajó en su rama y se unió con pull requests.",
        "Enrique: página principal y servicio 1 (Barbería Navaja Neón).",
        "El formulario valida nombre, fecha y hora antes de confirmar."
      ],
      carpeta: "actividades/actividad15-sitio-servicios/",
      vista: "actividades/actividad15-sitio-servicios/index.html",
      captura: "img/capturas/actividad15.jpg",
      extras: [
        { texto: "Barbería Navaja Neón", url: "actividades/actividad15-sitio-servicios/servicio1.html" },
        { texto: "Repositorio en GitHub", url: "https://github.com/enriquenova21/sitio-servicios" }
      ]
    },
    {
      num: 16, unidad: 5, tipo: "documento", fecha: "2026-11-30",
      titulo: "Alternativas a Git y GitHub",
      tecnologias: ["Git", "Mercurial", "SVN", "GitLab"],
      descripcion: "Investigación sobre control de versiones y plataformas de alojamiento: Mercurial, Bazaar, Fossil, SVN, Perforce, TFVC, GitLab, Bitbucket, Codeberg, Gitea, Forgejo y GitLab CE.",
      detalle: [
        "Distingue sistemas distribuidos (Git, Mercurial, Bazaar, Fossil) de centralizados (SVN, Perforce, TFVC).",
        "Compara plataformas en la nube con plataformas autoalojadas.",
        "Incluye figuras de los sitios oficiales y de los procesos de instalación.",
        "Cierra con conclusiones sobre cuándo conviene cada alternativa."
      ],
      carpeta: "actividades/actividad16-alternativas-git/",
      vista: "actividades/actividad16-alternativas-git/index.html",
      captura: "img/capturas/actividad16.jpg",
      extras: [{ texto: "Abrir documento (DOCX)", url: "actividades/actividad16-alternativas-git/docs/alternativas-git-github.docx" }],
      galeria: [
        "actividades/actividad16-alternativas-git/img/figura-01-mercurial.png",
        "actividades/actividad16-alternativas-git/img/figura-04-fossil.png",
        "actividades/actividad16-alternativas-git/img/figura-06-subversion.png",
        "actividades/actividad16-alternativas-git/img/figura-08-perforce.png",
        "actividades/actividad16-alternativas-git/img/figura-10-gitlab.png",
        "actividades/actividad16-alternativas-git/img/figura-12-bitbucket.png",
        "actividades/actividad16-alternativas-git/img/figura-20-gitlab-ce.png",
        "actividades/actividad16-alternativas-git/img/figura-21-gitlab-ce-instalacion.png"
      ]
    }
  ]
};
