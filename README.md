# Portafolio Web I

Portafolio digital del proyecto final de **Desarrollo Web I** (Programación Web I) · Universidad del Valle, Santa Cruz · Grupo C · 2026.

Reúne todas las actividades del semestre de cada integrante: desde los primeros ejercicios con HTML y CSS hasta Bootstrap, JavaScript y el trabajo colaborativo con Git y GitHub.

**Sitio publicado:** https://luks0072r.github.io/portafolio-web1/

## Integrantes

| Estudiante | Página | Rama |
|---|---|---|
| Lucas Castedo Pérez (@Luks0072r) | [`estudiante1/`](estudiante1/index.html) | `feat/estudiante1` |
| Enrique Leonel Rodríguez Farfán (@enriquenova21) | [`estudiante2/`](estudiante2/index.html) | `feat/estudiante2` |

## Qué tiene cada actividad

- Título y descripción breve.
- Captura de pantalla (`estudianteX/img/capturas/`).
- Botón **Vista previa** que abre la página real de la actividad, y un botón **Detalles** con la vista previa en vivo.

## Estructura

```
portafolio-web1/
├── index.html              portada del grupo
├── README.md
├── assets/                 estilos, scripts, fuentes y Bootstrap en local
├── estudiante1/
│   ├── index.html
│   ├── js/datos.js         lista de actividades
│   ├── img/capturas/
│   └── actividades/actividadNN-tema/ (index.html, css/, img/, docs/)
└── estudiante2/            misma estructura
```

Cada página de estudiante se arma desde su `js/datos.js`; para agregar una actividad basta con sumar un objeto a esa lista.

## Tecnologías

HTML, CSS y JavaScript sin frameworks de compilación. Bootstrap 5.3 y Bootstrap Icons **en local** (`assets/vendor/`), fuentes Orbitron, Chakra Petch y Share Tech Mono también en local. Diseño cyberpunk RGB adaptable a celular, con modo oscuro por defecto y modo claro, filtros por unidad, buscador y modo presentación.

## Ver en local

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático, por ejemplo `python -m http.server`.

## Flujo de trabajo

`main` tiene la versión oficial. Cada integrante trabaja en su propia rama con sus commits y la une a `main` con un pull request. GitHub Pages publica `main` automáticamente.
