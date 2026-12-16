# DESIGN.md

Documento de diseño del portafolio de Juan Pablo Mosquera Hinestroza. Es la fuente de verdad para lo que se construya en este repositorio. El contenido factual y las preguntas abiertas viven en `../NOTAS.md`.

Estado: fase 3, etapa 2. El portafolio es una sola página con scroll continuo. Portada, secciones, navegación por anclas, hilo de red y 404 terminados. La verificación final llega en la siguiente etapa.

## 1. Contexto

- Quién: estudiante de noveno semestre de Ingeniería de Sistemas en Cali, Colombia.
- Para quién: reclutadores y líderes técnicos que revisan el portafolio antes de una práctica profesional.
- Qué debe lograr: que alguien entienda en dos minutos qué construye, cómo lo construye y cómo contactarlo.
- Acción principal: escribir al correo. GitHub y LinkedIn son acciones secundarias.
- Tono: sobrio, preciso, técnico, cálido y honesto. Primera persona. Sin adjetivos inflados, sin métricas inventadas y sin presentar ejercicios de clase como producto.
- Restricciones: sin frameworks, sin build obligatorio, sin shaders, sin WebGL, sin escenas de scroll y sin imágenes de stock o generadas con IA.

## 2. Estética

- Dirección: carta de red técnica. Un índice de trabajo con la precisión de un diagrama y la calma de una página editorial.
- Rasgo que ordena todo: asimetría editorial. El texto ocupa la izquierda, el mapa ocupa la derecha y las secciones siguientes repiten esa tensión entre columna de lectura y columna de referencia.
- Movimiento de firma: el hilo de red. Una línea vertical fina recorre la página, un nodo marca cada sección y un punto dorado avanza con el scroll. El anillo de la portada conserva su paquete dorado de una sola pasada. El anillo y la lista de rutas se iluminan juntos con `:has()`.
- Material: superficies planas, reglas finas, mucho aire. Sin glassmorphism, sin blobs, sin gradientes morados, sin sombras difusas y sin tarjetas idénticas.

## 3. Tipografía

- Display: Bricolage Grotesque, autoalojada en `assets/fonts/`, licencia OFL.
- Cuerpo: Newsreader, autoalojada en `assets/fonts/`, licencia OFL.
- Sin fuente monoespaciada. Los fragmentos de código usan la display con `font-variant-numeric: tabular-nums` cuando haga falta.
- Escala fluida con `clamp()`. Base 18px.
- Medida de lectura: 60 a 68 caracteres. `text-wrap: pretty` en párrafos y `text-wrap: balance` en titulares.
- Display en 700 para el nombre y los títulos. Cuerpo en 400. Etiquetas en 500.
- Sin versalitas, sin mayúsculas sostenidas y sin cursivas decorativas. La única cursiva prevista es para citas o atribuciones.

| Paso | Tamaño | Interlínea | Uso |
|---|---|---|---|
| nombre | clamp(2.9rem, 6.4vw, 5.25rem) | 0.92 | h1 de la portada |
| h2 | clamp(2rem, 4.4vw, 3.1rem) | 1.02 | títulos de sección |
| h3 | clamp(1.35rem, 2.2vw, 1.75rem) | 1.1 | proyectos y casos |
| lead | clamp(1.05rem, 1.55vw, 1.25rem) | 1.55 | entrada de la portada |
| cuerpo | 1.125rem | 1.6 | texto corrido |
| pequeño | 0.9rem | 1.45 | metadatos y notas |
| etiqueta | 0.8rem | 1.3 | tipos de proyecto |

## 4. Color

- Estrategia: teal profundo, papel claro y oro como señal. Se aleja del índigo y del violeta por defecto y se apoya en el material del proyecto: redes, terminal, papel técnico.
- Distribución: 65% neutro, 30% teal, 5% oro. El oro solo marca el paquete, la acción principal, el foco y el estado activo.
- El fondo de la portada es teal profundo en los dos temas. Las secciones de lectura usan papel claro en tema claro y teal casi negro en tema oscuro.
- Todos los pares de texto cumplen AA. El texto principal está entre 12:1 y 14:1. El texto secundario está por encima de 6:1. El oro sobre el teal profundo está en 8:1.
- No se usa texto gris sobre color. Los secundarios son el mismo tono, más claro o más oscuro según el fondo.

| Rol | Claro | Oscuro |
|---|---|---|
| papel | oklch(0.965 0.008 190) | oklch(0.20 0.018 205) |
| superficie | oklch(0.93 0.012 190) | oklch(0.245 0.02 205) |
| tinta | oklch(0.255 0.03 210) | oklch(0.93 0.012 190) |
| secundario | oklch(0.46 0.03 210) | oklch(0.74 0.025 195) |
| línea | oklch(0.82 0.02 200) | oklch(0.34 0.025 200) |
| línea fuerte | oklch(0.62 0.03 200) | oklch(0.50 0.025 200) |
| teal profundo | oklch(0.30 0.052 205) | oklch(0.17 0.022 205) |
| texto sobre teal | oklch(0.95 0.012 190) | oklch(0.95 0.01 190) |
| secundario sobre teal | oklch(0.78 0.03 195) | oklch(0.76 0.022 195) |
| oro | oklch(0.84 0.155 85) | oklch(0.84 0.14 85) |
| tinta sobre oro | oklch(0.20 0.03 210) | oklch(0.20 0.03 210) |

## 5. Espaciado, radio y sombra

- Base de 4px. Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Radios: 2px para detalles y 5px para controles. Nada de tarjetas redondeadas.
- Sombra: ninguna. La jerarquía se resuelve con bordes definidos, cambios de superficie y espacio.
- Regla de separación: el espacio entre grupos es al menos el doble del espacio dentro de un grupo.

## 6. Layout y composición

- Ancho de lectura: 76rem máximo, con márgenes laterales fluidos.
- Portada de dos columnas en escritorio: texto 46%, mapa 54%, separación de 5rem máximo. El mapa se alinea al borde derecho de la retícula; el texto conserva la medida de lectura a la izquierda.
- La portada ocupa 100svh en 1440x900. En 1366x768 el mapa se limita a 34rem de ancho para no empujar la página. En tableta y teléfono puede crecer en vertical, pero nunca muestra la sección siguiente en el primer pantallazo de escritorio.
- Anillo: SVG de 640x520 unidades, nodos en cruz, etiquetas fuera de la órbita y una lista de rutas debajo. La lista funciona como versión táctil y accesible del mapa. Las etiquetas crecen en contenedores estrechos y los subtítulos se ocultan por debajo de 24rem.
- Las filas de proyecto usan una retícula de dos columnas para alinear título, descripción y ficha. En tableta se apilan. Cada proyecto cabe en una o dos pantallas de 1440x900.
- Breakpoints: 48rem, 64rem y 80rem. Container queries en el anillo y en las fichas.
- Densidad: aireada. El escaneo es en F: nombre, entrada, acción, mapa.
- Una sola página con scroll continuo. Orden: portada, código abierto y sistemas, Copiloto, otros proyectos, herramientas, sobre mí y contacto. Sin páginas de caso ni transiciones entre páginas.
- Cabecera fija con el menú de secciones. El hilo corre por el margen izquierdo y une todas las secciones.

## 7. Componentes y estados

- Botón principal: oro lleno, texto teal, 44px de alto mínimo. Un solo botón lleno por vista.
- Botón secundario: borde de 1px, fondo transparente, texto claro sobre teal. Sin tercer estilo.
- Enlaces de texto: subrayado al pasar el cursor y en foco, con `text-underline-offset`.
- Selector de tema: selector nativo estilizado, 40px de alto, con etiqueta accesible. Opciones: sistema, claro, oscuro. Persiste en `localStorage` dentro de `try/catch`.
- Menú de secciones: anclas con scroll suave. La sección visible se marca con `aria-current="location"` y una línea dorada. La cabecera es fija con efecto vidrio y adapta contraste sobre secciones claras/oscuras.
- Nodos del anillo: círculo con borde claro; en hover o foco se llenan de oro y aparece un halo. El texto se subraya en foco.
- Foco: contorno de 2px con offset de 4px. En la portada y el contacto es oro; en las secciones claras es teal profundo. Nunca se elimina el foco.
- Estados vacíos, de carga y de error: no aplican. Los enlaces externos llevan `rel="noopener"` y una nota si el destino no está desplegado.

## 8. Movimiento

- `prefers-reduced-motion: reduce` desactiva animaciones. La página queda estática y el contenido visible.
- Reveal: `opacity 0 + translateY(40px)` -> visible en 900 ms con `cubic-bezier(.22, 1, .36, 1)`. Se activa con `IntersectionObserver` (`rootMargin: 0px 0px -8% 0px`, `threshold: 0.08`) y se desobserva al activar. Hijos escalonados con `--i` (80 ms). Sin JS/soporte/reduced-motion: visible por defecto.
- Pieza principal: escala 0.88 -> 1 según scroll (`transform-origin: top`). `animation-timeline: view()` dentro de `@supports`; fallback `requestAnimationFrame` + listener passive solo mientras el elemento está visible (`will-change` solo entonces). Usado en anillo de portada y media de Copiloto.
- Hilo de red: línea vertical fija al margen izquierdo, nodo por sección y punto dorado que baja con el progreso de scroll. `animation-timeline: scroll()` con respaldo JS.
- Cabecera fija con vidrio (`backdrop-filter: blur/saturate`), cambia de estilo sobre secciones claras (`.section--light`) y marca sección actual por `IntersectionObserver`/scroll.
- Nodos del anillo: cercanía del puntero con curva de coseno (radio ~110 px), solo ratón fino; foco de teclado aplica el mismo agrandado. En táctil no.
- Media de proyecto: componente con póster y `<video muted loop playsinline preload="none" data-autoplay>` comentado hasta que exista `assets/video/copiloto.webm` y póster real. JS reproduce/pausa por visibilidad (no en reduced-motion).
- Sin scroll-jacking, sin secciones fijadas, sin parallax pesado y sin librerías. Solo `transform` y `opacity`.

## 9. Técnicas modernas y alternativas

| Técnica | Uso | Alternativa si no está disponible |
|---|---|---|
| `clamp()` | tipografía y márgenes fluidos | media queries con tamaños fijos |
| `text-wrap: balance` y `pretty` | titulares y párrafos | cortes manuales con `<br>` donde haga falta |
| `light-dark()` | tokens de color por tema | `@media (prefers-color-scheme: dark)` con valores explícitos |
| `color-mix()` | halos, bordes y estados hover | valores RGBA calculados a mano |
| `:has()` | sincronizar anillo, lista y fichas | clase `.is-active` añadida con JS |
| container queries | etiquetas del anillo y fichas | media queries por viewport |
| `subgrid` | no se usa; las filas usan dos columnas | columnas fijas |
| `@starting-style` | aparición del selector de tema | aparecer sin transición |
| `animation-timeline: view()` | entradas de sección dentro de `@supports` | `IntersectionObserver` con `.is-visible` |
| `animation-timeline: scroll()` | punto dorado del hilo | `--scroll-progress` calculado en el scroll |
| `IntersectionObserver` | resaltar la sección visible | listener de `scroll` limitado con `requestAnimationFrame` |
| `scroll-behavior: smooth` | navegación por anclas | salto directo con `prefers-reduced-motion` |

Cada técnica va dentro de `@supports` cuando su ausencia pueda romper el layout. `light-dark()` requiere `color-scheme` en `:root`; el selector de tema cambia esa propiedad y el `<meta name="color-scheme">` al mismo tiempo.

## 10. Accesibilidad

- Contraste AA verificado en claro y oscuro. Texto normal por encima de 4.5:1, texto grande por encima de 3:1.
- Enlace para saltar al contenido.
- Anillo operable con Tab. Cada nodo es un enlace con nombre accesible. La lista de rutas duplica los destinos con texto visible y objetivos de 44px.
- El estado activo no se comunica solo con color: hay halo, subrayado, cambio de relleno y `aria-current`.
- El selector de tema tiene etiqueta asociada y estado visible.
- `prefers-reduced-motion` respetado: scroll instantáneo, sin entradas animadas y sin punto en movimiento.
- El hilo es decorativo y queda fuera del árbol de accesibilidad con `aria-hidden`.
- Sin contenido que dependa de JavaScript para ser visible. El tema sigue al sistema si el script no corre y las entradas no ocultan nada por defecto.

## 11. Contenido y secciones

- `index.html` es una sola página con anclas. Orden: portada (`#inicio`), código abierto y sistemas (`#sistemas`), Copiloto (`#copiloto`), otros proyectos (`#otros-proyectos`), herramientas (`#herramientas`), sobre mí (`#sobre-mi`) y contacto (`#contacto`).
- El anillo de la portada apunta a `#copiloto`, `#vt-lens-nix`, `#nixos-config` y `#otros-proyectos`.
- Código abierto y sistemas: `vt-lens-nix` (flake que empaqueta VT Lens, autor único) y `nixos-config` (configuración declarativa de NixOS con Home Manager para tres hosts). El README de `nixos-config` está equivocado, así que la sección se escribe desde `flake.nix`, `configuration.nix`, `home.nix` y los módulos.
- Copiloto: proyecto de grado en desarrollo, prototipo funcional avanzado y trabajo en grupo sin precisar rol. La demo pública es solo el frontend en modo mock, enlazada como "demo del frontend (modo mock)" y sin iframe. La ejecución de referencia es local. Sin métricas, sin resultados, sin usuarios y sin nombres de compañeros.
- Otros proyectos: SkyRush (grupo de cuatro, aplicación web con backend y CRUD, sin demo), Sin Exquemaz (grupo de cinco, React con Vite, ejercicio de clase que la empresa no recibió) y Diseño de redes (en parejas, Cisco Packet Tracer, subneteo, DNS y topología en anillo). Sin enlaces porque no hay repositorio ni despliegue.
- El PR de VT-Lens se menciona como "PR de documentación aceptado", sin número ni fecha. El enlace lo añade Juan Pablo.
- La hoja de vida no se publica. El botón de descarga queda comentado en el HTML y su activación se explica en `../NOTAS.md`.
- `404.html`: misma identidad, un enlace de vuelta y el sistema de la página principal.

## 12. Tokens

```css
:root {
  color-scheme: light dark;

  --font-display: "Bricolage Grotesque", system-ui, sans-serif;
  --font-body: "Newsreader", Georgia, serif;

  --paper: light-dark(oklch(0.965 0.008 190), oklch(0.20 0.018 205));
  --surface: light-dark(oklch(0.93 0.012 190), oklch(0.245 0.02 205));
  --ink: light-dark(oklch(0.255 0.03 210), oklch(0.93 0.012 190));
  --muted: light-dark(oklch(0.46 0.03 210), oklch(0.74 0.025 195));
  --line: light-dark(oklch(0.82 0.02 200), oklch(0.34 0.025 200));
  --line-strong: light-dark(oklch(0.62 0.03 200), oklch(0.50 0.025 200));
  --deep: light-dark(oklch(0.30 0.052 205), oklch(0.17 0.022 205));
  --on-deep: light-dark(oklch(0.95 0.012 190), oklch(0.95 0.01 190));
  --on-deep-muted: light-dark(oklch(0.78 0.03 195), oklch(0.76 0.022 195));
  --gold: light-dark(oklch(0.84 0.155 85), oklch(0.84 0.14 85));
  --gold-ink: oklch(0.20 0.03 210);
  --focus: light-dark(oklch(0.30 0.052 205), oklch(0.84 0.14 85));

  --wrap: 76rem;
  --gutter: clamp(1.25rem, 4.5vw, 3.5rem);
  --radius-xs: 2px;
  --radius-sm: 5px;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
}

[data-theme="light"] { color-scheme: light; }
[data-theme="dark"] { color-scheme: dark; }
```

## 13. Auditoría de slop

- Fecha: 4 de diciembre de 2026.
- Resultado: las comprobaciones propias no encuentran fallas reales de contraste, foco, tamaño táctil, navegación, anclas ni historial en 390, 768, 1366, 1440 y 1920. `consistency.mjs` conserva fallas de geometría de una sección por pantalla, de páginas sin imágenes y de CTA que no aplican al encargo; se detallan en `../NOTAS.md`. Los dos avisos de contraste de la ficha de Copiloto a 1366 corresponden al fotograma intermedio de la entrada, no al estado final.
- Tells revisados: sin degradado morado, sin glassmorphism, sin tres tarjetas idénticas, sin iconos genéricos, sin emojis, sin blobs, sin contadores inventados, sin parallax, sin cursor personalizado y sin máquina de escribir.
- La única pieza de color fuerte es el oro. El resto es teal, papel y tinta.
- El anillo es el movimiento de firma y no se repite en cada sección.
- Los textos no usan rayas largas, tríadas forzadas, etiquetas en negrita ni adjetivos inflados.

## 14. Pendientes

- Confirmar en `../NOTAS.md` el rol exacto en Copiloto.
- Revisar la captura de la demo de Copiloto antes de usarla en el sitio.
- Añadir `og:image` cuando exista una captura definitiva de 1200x630.
- Ejecutar `perf.mjs` y `gate.mjs` en el cierre.
- Revisar a ojo las capturas de `../capturas/` en los cinco anchos.

## 15. Changelog

- 2026-12-04: creación del sistema, portada y anillo. Se fijan tokens, tipografía, color, movimiento y reglas de contenido.
- 2026-12-04: verificación de la etapa 1. Portada de 100svh en 1440x900 y 1366x768, capturas en cinco anchos, tema claro/oscuro y movimiento reducido, `legacy-scan` sin hallazgos y enlaces comprobados.
- 2026-12-04: etapa 2. El sitio pasa a una sola página con scroll continuo, hilo de red con `scroll()`, entradas con `view()` y respaldo, scroll spy con `replaceState` y `404.html`. Se retiran las páginas de caso y las view transitions entre páginas.
