# Lía Ferrer — Interiorismo

Landing page para un estudio de interiorismo cálido y a medida. Proyecto estático construido con **HTML**, **JavaScript** y **Tailwind CSS** (vía CDN), sin framework ni proceso de compilación.

> Marca, textos, proyectos y datos de contacto son ficticios y se usan como demostración.

---

## Cómo verlo

Se puede ver desde `https://lucasdvillegas.github.io/interior-designer-landing/`

---

## Características

- Diseño editorial cálido: crema, arena, arcilla y oliva.
- Tipografías **Bricolage Grotesque**, **Instrument Serif** e **Inter**.
- Header fijo con cambio de fondo al hacer scroll y menú móvil a pantalla completa.
- Hero con tarjetas flotantes, insignia circular giratoria y fila de cifras.
- Sección de servicios, marquesina animada y presentación del estudio.
- Portafolio con filtros por categoría y ficha ampliada en modal accesible (focus trap, cierre con `Esc`).
- Carrusel de testimonios con autoplay, pausa al pasar el ratón, flechas y puntos.
- Formulario de contacto con validación en cliente y mensaje de confirmación.
- Animaciones de aparición al hacer scroll, respetando `prefers-reduced-motion`.
- Enlace «saltar al contenido», foco visible y etiquetas ARIA.
- Imágenes locales con `loading="lazy"` (salvo el hero, con `fetchpriority="high"`).

---

## Estructura

```
diseño_de_interiores/
├── index.html              # Página completa (secciones, Tailwind config y metadatos)
├── robots.txt              # Indexación básica para producción
└── assets/
    ├── css/
    │   └── styles.css      # Componentes, animaciones y ajustes de accesibilidad
    ├── js/
    │   └── main.js         # Menú, scroll, filtros, modal, carrusel y formulario
    └── img/
        ├── hero.jpg
        ├── designer.jpg
        ├── detail.jpg
        ├── project-salon.jpg
        ├── project-cocina.jpg
        ├── project-dormitorio.jpg
        ├── project-bano.jpg
        ├── project-olivo.jpg
        └── featured.jpg
```
