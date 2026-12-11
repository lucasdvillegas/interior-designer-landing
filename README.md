# Lía Ferrer — Interiorismo

Landing page para un estudio de interiorismo cálido y a medida. Proyecto estático construido con **HTML**, **JavaScript** y **Tailwind CSS** (vía CDN), sin framework ni proceso de compilación.

> Marca, textos, proyectos y datos de contacto son ficticios y se usan como demostración.

---

## Cómo verlo

La forma más rápida es abrir `index.html` en el navegador. Para que todo funcione igual que en producción (rutas relativas, fuentes y `robots.txt`), sirve la carpeta con un servidor local:

```bash
# Opción 1: Node
npx serve .

# Opción 2: Python
python -m http.server 8000
```

Después visita `http://localhost:3000` o `http://localhost:8000`.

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

---

## Personalización

### Colores y tipografías

La paleta está definida en el bloque `tailwind.config` de `index.html`:

| Token    | Valor     | Uso                              |
| -------- | --------- | -------------------------------- |
| `cream`  | `#FAF6EF` | Fondo principal                  |
| `sand`   | `#F1E8DB` | Secciones alternas               |
| `linen`  | `#E5D6C3` | Detalles y bordes                |
| `ink`    | `#1C1917` | Texto y footer                   |
| `clay`   | `#B2532C` | Acento principal                 |
| `olive`  | `#6E6B52` | Acento secundario                |

Si cambias un color, actualízalo también en las variables `:root` de `assets/css/styles.css` para que los componentes personalizados (botones, formulario, etc.) usen el mismo valor.

Para cambiar las fuentes, edita el enlace de Google Fonts y las entradas `fontFamily` del mismo bloque de configuración.

### Proyectos y textos

- Los textos y las secciones están directamente en `index.html`.
- Los datos de cada proyecto (título, categoría, año, medidas, imagen, descripción y texto alternativo) viven en el objeto `PROJECTS` de `assets/js/main.js`.
- Las tarjetas del portafolio se enlazan con `data-project="clave"`; esa clave debe coincidir con la del objeto `PROJECTS` (`almagro`, `malasana`, `alella`, `serena`, `olivo`, `lume`).
- Las categorías de los filtros son `todos`, `salon`, `cocina`, `dormitorio` y `bano`.

### Imágenes

Sustituye los archivos de `assets/img/` manteniendo los nombres, o actualiza las rutas en `index.html` y `assets/js/main.js`. Recomendaciones:

- Formato JPG/WebP, lado mayor entre 1600 y 2000 px.
- Comprime antes de publicar (por ejemplo con [Squoosh](https://squoosh.app/)).
- Mantén textos alternativos descriptivos en castellano.

---

## Formulario de contacto

El formulario es **demostrativo**: valida nombre, email y mensaje, muestra errores junto a cada campo y una confirmación en la propia página. **No envía datos a ningún servidor.**

Para conectarlo, puedes:

1. **Servicio sin backend** (Formspree, Basin, Getform…): añade el `action` y el `method="POST"` al `<form>` y elimina el `preventDefault` del envío en `main.js`.
2. **Netlify Forms**: añade `netlify` y un `name` al formulario.
3. **API propia**: envía los datos con `fetch()` desde el manejador de `submit`.

Recuerda incluir una política de privacidad real y el consentimiento correspondiente antes de publicar.

---

## Imágenes y licencias

Las fotografías son de **[Unsplash](https://unsplash.com)** y se usan bajo la [Unsplash License](https://unsplash.com/license): gratuitas para uso comercial, sin necesidad de atribución. Todas están descargadas y almacenadas localmente; la página no hace *hotlinking*.

| Archivo                  | Contenido                                                        |
| ------------------------ | ---------------------------------------------------------------- |
| `hero.jpg`               | Salón cálido con sofá gris, madera y grandes ventanales          |
| `designer.jpg`           | Retrato de la diseñadora                                         |
| `detail.jpg`             | Jarras de cerámica artesanal                                     |
| `project-salon.jpg`      | Salón con sofá crema, alfombra terracota y ratán                 |
| `project-cocina.jpg`     | Cocina con isla de madera y lámparas colgantes                   |
| `project-dormitorio.jpg` | Dormitorio con cabecero de madera y textiles terracota           |
| `project-bano.jpg`       | Baño con roble claro, piedra negra y pared verde salvia          |
| `project-olivo.jpg`      | Dormitorio con biombo de ratán y cestas de mimbre                |
| `featured.jpg`           | Salón de Casa Lume con lámparas de ratán y cojines terracota     |

Si el proyecto pasa a producción con un porfolio real, sustituye estas fotografías por las del estudio y revisa sus derechos de uso.

El logotipo, el favicon y las ilustraciones SVG son originales del proyecto.

---

## Accesibilidad

- Lighthouse: **100 / 100 en accesibilidad** (Chrome, viewport de 1440 px).
- Enlace de salto al contenido, landmarks HTML5 y jerarquía de encabezados.
- Modal con `role="dialog"`, `aria-modal`, foco atrapado y devolución del foco al cerrar.
- Formulario con `label` asociados, `aria-invalid`, `aria-describedby` y región `aria-live`.
- Contraste de texto revisado sobre fondos crema, arena y arcilla.
- Objetivos táctiles del carrusel de al menos 24 × 24 px.
- Animaciones desactivadas con `prefers-reduced-motion: reduce`.

---

## Antes de publicar

- [ ] Sustituir email, teléfono, dirección y redes sociales por los reales.
- [ ] Enlazar «Aviso legal» y «Privacidad» a páginas reales.
- [ ] Conectar el formulario a un servicio o API.
- [ ] Cambiar `og:image` por una URL absoluta (`https://tudominio.com/assets/img/hero.jpg`).
- [ ] Añadir el dominio definitivo en `robots.txt` / sitemap si se necesita.
- [ ] Optimizar las imágenes y, si se desea, migrar Tailwind CDN a una build de producción.
- [ ] Revisar textos y fotografías con la persona o estudio real.

---

## Notas técnicas

- Tailwind se carga desde `https://cdn.tailwindcss.com`. Es cómodo para prototipos y demos, pero para producción conviene generar un CSS optimizado con Tailwind CLI.
- `robots.txt` existe para que el sitio sea indexable al servirlo por HTTP. Abierto como `file://`, Lighthouse no puede leerlo y lo marca como no válido; es un aviso esperado en local.
- El año del footer se actualiza automáticamente con JavaScript.
