/* Datos del portafolio de Lucas Castedo Pérez.
   Cada objeto es una actividad. La página se arma sola a partir de esta lista. */
window.PORTAFOLIO = window.PORTAFOLIO || {};
window.PORTAFOLIO.estudiante1 = {
  nombre: "Lucas Castedo Pérez",
  corto: "Lucas",
  github: "Luks0072r",
  paleta: "uva",
  frase: "De una tabla con bordes negros a un sitio con reservas en JavaScript.",
  actividades: [
    {
      num: 1, unidad: 1, tipo: "documento", fecha: "2026-08-13",
      titulo: "Internet y web",
      tecnologias: ["DNS", "nslookup", "Investigación"],
      descripcion: "Lista de 15 sitios conocidos con su dominio y la IP que devuelve nslookup, más la diferencia entre página web y sistema web.",
      detalle: [
        "Se consultó con nslookup la IP de sitios como Google, YouTube, Wikipedia o Netflix.",
        "Cada sitio va con su dominio, el comando usado y la captura de la consulta."
      ],
      carpeta: "actividades/actividad01-internet-web/",
      vista: "actividades/actividad01-internet-web/index.html",
      captura: "img/capturas/actividad01.jpg",
      extras: [{ texto: "Abrir PDF", url: "actividades/actividad01-internet-web/docs/internet-y-web.pdf" }]
    },
    {
      num: 2, unidad: 1, tipo: "documento", fecha: "2026-08-14",
      titulo: "Tipos de hosting",
      tecnologias: ["Hosting", "Informe grupal", "Infografía"],
      descripcion: "Informe grupal que compara el hosting compartido con el dedicado: concepto, características, ventajas, desventajas y precios de referencia.",
      detalle: [
        "Trabajo en grupo con compañeros del curso.",
        "Incluye dos infografías, una por cada tipo de hosting."
      ],
      carpeta: "actividades/actividad02-tipos-hosting/",
      vista: "actividades/actividad02-tipos-hosting/index.html",
      captura: "img/capturas/actividad02.jpg",
      extras: [{ texto: "Abrir PDF", url: "actividades/actividad02-tipos-hosting/docs/informe-tipos-hosting.pdf" }],
      galeria: [
        "actividades/actividad02-tipos-hosting/img/hosting-compartido.jpg",
        "actividades/actividad02-tipos-hosting/img/hosting-dedicado.jpg"
      ]
    },
    {
      num: 3, unidad: 1, tipo: "documento", fecha: "2026-08-24",
      titulo: "Servidores de base de datos",
      tecnologias: ["Servidores", "SQL", "MySQL"],
      descripcion: "Investigación sobre el servidor de base de datos: qué es, protocolos con los que trabaja (TCP/IP, ODBC, JDBC, TDS), software común y guía rápida para instalar MySQL Server.",
      detalle: [
        "Se entregó junto con una presentación en Canva y un video.",
        "Explica las propiedades ACID y el modelo cliente-servidor."
      ],
      carpeta: "actividades/actividad03-servidores/",
      vista: "actividades/actividad03-servidores/index.html",
      captura: "img/capturas/actividad03.jpg",
      extras: [
        { texto: "Abrir PDF", url: "actividades/actividad03-servidores/docs/servidor-base-de-datos.pdf" },
        { texto: "Presentación en Canva", url: "https://canva.link/2p9zi7sggnma4gw" },
        { texto: "Video", url: "https://www.youtube.com/watch?v=KvC7iM6O4ik" }
      ]
    },
    {
      num: 4, unidad: 2, tipo: "sitio", fecha: "2026-09-11",
      titulo: "Formulario dentro de una tabla",
      tecnologias: ["HTML", "Formularios", "Tablas"],
      descripcion: "Formulario de datos armado dentro de una tabla de dos columnas, con campos de nombre, contraseña, correo, edad y fecha, una lista de universidades y botones Reset y Submit.",
      carpeta: "actividades/actividad04-tablas-formularios/",
      vista: "actividades/actividad04-tablas-formularios/index.html",
      captura: "img/capturas/actividad04.jpg"
    },
    {
      num: 5, unidad: 2, tipo: "sitio", fecha: "2026-09-14",
      titulo: "Reglas CSS con chistes",
      tecnologias: ["HTML", "CSS"],
      descripcion: "Página de chistes de programadores para practicar CSS en línea, en la etiqueta style, y selectores por etiqueta, id y clase.",
      carpeta: "actividades/actividad05-css-style/",
      vista: "actividades/actividad05-css-style/index.html",
      captura: "img/capturas/actividad05.jpg"
    },
    {
      num: 6, unidad: 2, tipo: "sitio", fecha: "2026-09-17",
      titulo: "CSS en un archivo externo",
      tecnologias: ["HTML", "CSS externo"],
      descripcion: "Página que explica cómo enlazar una hoja de estilos con la etiqueta link y lo aplica a una biografía de Simón Bolívar con una lista de sus logros.",
      carpeta: "actividades/actividad06-css-externo/",
      vista: "actividades/actividad06-css-externo/index.html",
      captura: "img/capturas/actividad06.jpg"
    },
    {
      num: 7, unidad: 2, tipo: "sitio", fecha: "2026-09-18",
      titulo: "Modelo de cajas",
      tecnologias: ["HTML", "CSS", "Box model"],
      descripcion: "Tres cajas con distintos márgenes, rellenos, bordes y una posición absoluta para ver cómo funciona el modelo de cajas de CSS.",
      carpeta: "actividades/actividad07-modelo-cajas/",
      vista: "actividades/actividad07-modelo-cajas/index.html",
      captura: "img/capturas/actividad07.jpg"
    },
    {
      num: 8, unidad: 3, tipo: "sitio", fecha: "2026-10-08",
      titulo: "Primeros componentes de Bootstrap",
      tecnologias: ["HTML", "Bootstrap 5"],
      descripcion: "Barra de navegación con menú desplegable y buscador, y una fila de botones para comparar un botón sin Bootstrap con los estilos btn de Bootstrap.",
      carpeta: "actividades/actividad08-bootstrap-componentes/",
      vista: "actividades/actividad08-bootstrap-componentes/index.html",
      captura: "img/capturas/actividad08.jpg"
    },
    {
      num: 9, unidad: 3, tipo: "sitio", fecha: "2026-10-09",
      titulo: "Grillas: maqueta de blog",
      tecnologias: ["HTML", "Grid de Bootstrap"],
      descripcion: "Práctica de filas y columnas (row y col) que termina en la maqueta de un blog sobre el sistema solar, con menú, texto, lista de planetas y pie.",
      carpeta: "actividades/actividad09-bootstrap-grillas/",
      vista: "actividades/actividad09-bootstrap-grillas/index.html",
      captura: "img/capturas/actividad09.jpg"
    },
    {
      num: 10, unidad: 3, tipo: "sitio", fecha: "2026-10-12",
      titulo: "Tajibo24, tienda de barrio",
      tecnologias: ["Bootstrap local", "Carrusel", "CSS"],
      descripcion: "Página de una tienda abierta las 24 horas con carrusel, productos más pedidos, horarios, contacto y ubicación, hecha con Bootstrap descargado en local y apoyo de IA.",
      detalle: [
        "Usa variables CSS propias para los colores de la marca.",
        "El carrusel muestra salteñas, bebidas, recargas y la fachada de la tienda."
      ],
      carpeta: "actividades/actividad10-tajibo24/",
      vista: "actividades/actividad10-tajibo24/index.html",
      captura: "img/capturas/actividad10.jpg"
    },
    {
      num: 11, unidad: 3, tipo: "sitio", fecha: "2026-10-16",
      titulo: "Taza Negra, todo sobre el café",
      tecnologias: ["Bootstrap", "Carrusel", "Formulario"],
      descripcion: "Sitio sobre café basado en los ejemplos de Bootstrap: carrusel, tarjetas de tipos de café, pasos para un filtrado, tabla de medidas y una página de ingreso.",
      carpeta: "actividades/actividad11-taza-negra/",
      vista: "actividades/actividad11-taza-negra/index.html",
      captura: "img/capturas/actividad11.jpg",
      extras: [{ texto: "Página de ingreso", url: "actividades/actividad11-taza-negra/login.html" }]
    },
    {
      num: 12, unidad: 4, tipo: "evidencia", fecha: "2026-10-29",
      titulo: "Netacad: JavaScript Essentials 1",
      tecnologias: ["JavaScript", "Cisco Netacad"],
      descripcion: "Avance del curso JavaScript Essentials 1 de Cisco Networking Academy: examen del módulo 2 (variables, tipos de datos y conversiones) aprobado con 75 %.",
      carpeta: "actividades/actividad12-netacad-javascript/",
      vista: "actividades/actividad12-netacad-javascript/index.html",
      captura: "img/capturas/actividad12.jpg",
      galeria: [
        "actividades/actividad12-netacad-javascript/img/modulo2-75.png",
        "actividades/actividad12-netacad-javascript/img/modulo2-curso.png"
      ]
    },
    {
      num: 13, unidad: 5, tipo: "evidencia", fecha: "2026-11-16",
      titulo: "Cuentas en GitLab y GitHub",
      tecnologias: ["Git", "GitLab", "GitHub"],
      descripcion: "Creación de cuentas en GitLab y GitHub, los dos sitios más usados para el control de versiones, con capturas de ambos perfiles.",
      carpeta: "actividades/actividad13-control-versiones/",
      vista: "actividades/actividad13-control-versiones/index.html",
      captura: "img/capturas/actividad13.jpg",
      galeria: [
        "actividades/actividad13-control-versiones/img/perfil-gitlab.png",
        "actividades/actividad13-control-versiones/img/perfil-github.png"
      ]
    },
    {
      num: 14, unidad: 5, tipo: "sitio", fecha: "2026-11-20",
      titulo: "Guía de Git y GitHub",
      tecnologias: ["HTML", "CSS", "JavaScript", "Git"],
      descripcion: "Guía de Git paso a paso con menú lateral: instalación, flujo básico, ramas, conflictos, pull requests y chuleta de comandos. Se subió a GitHub con varios commits.",
      detalle: [
        "Proyecto de manipulación del DOM subido a un repositorio público.",
        "Las capturas muestran los commits en la terminal y el repositorio en GitHub."
      ],
      carpeta: "actividades/actividad14-guia-git/",
      vista: "actividades/actividad14-guia-git/index.html",
      captura: "img/capturas/actividad14.jpg",
      extras: [{ texto: "Repositorio en GitHub", url: "https://github.com/Luks0072r/tarea-del-20" }],
      galeria: [
        "actividades/actividad14-guia-git/img/commits-git.png",
        "actividades/actividad14-guia-git/img/repositorio-github.png"
      ]
    },
    {
      num: 15, unidad: 5, tipo: "sitio", fecha: "2026-11-23",
      titulo: "Aurora Servicios (trabajo colaborativo)",
      tecnologias: ["HTML", "CSS", "JavaScript", "Ramas Git"],
      descripcion: "Sitio en pareja con dos servicios. Lucas hizo el Estudio de Yoga Prana en su rama: filtro de clases por nivel, cupos y reservas que se pueden cancelar.",
      detalle: [
        "Repositorio compartido con Enrique Rodríguez; cada uno trabajó en su rama y se unió con pull requests.",
        "Lucas: servicio 2 (yoga). Enrique: página principal y servicio 1 (barbería)."
      ],
      carpeta: "actividades/actividad15-sitio-servicios/",
      vista: "actividades/actividad15-sitio-servicios/servicio2.html",
      captura: "img/capturas/actividad15.jpg",
      extras: [
        { texto: "Página principal del sitio", url: "actividades/actividad15-sitio-servicios/index.html" },
        { texto: "Repositorio en GitHub", url: "https://github.com/enriquenova21/sitio-servicios" }
      ]
    },
    {
      num: 16, unidad: 5, tipo: "evidencia", fecha: "2026-11-30",
      titulo: "Netacad: curso de JavaScript completo",
      tecnologias: ["JavaScript", "Cisco Netacad"],
      descripcion: "Cierre del curso JavaScript Essentials 1: los seis exámenes de módulo y el examen final rendidos, con 581 de 700 puntos (83 %).",
      carpeta: "actividades/actividad16-netacad-final/",
      vista: "actividades/actividad16-netacad-final/index.html",
      captura: "img/capturas/actividad16.jpg",
      galeria: [
        "actividades/actividad16-netacad-final/img/calificaciones.png",
        "actividades/actividad16-netacad-final/img/modulos-completados.png"
      ]
    }
  ]
};
