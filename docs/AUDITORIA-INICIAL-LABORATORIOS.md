# Auditoría inicial del módulo Laboratorios
## Rama: `feature/experiencias-aprendizaje`

**Fuente revisada:** rama `main` del repositorio `ruralstemlab/tellus`.  
**Fecha de revisión:** 3 de diciembre de 2026.  
**Alcance:** lectura de componentes, plantillas, estilos, rutas y recursos compartidos.  
**Cambios de código funcional o visual realizados en esta auditoría:** ninguno.

## 1. Estructura actual observada

El módulo está organizado bajo:

`src/app/pages/laboratorios/`

Contiene:
- Página principal: `laboratorios.ts`, `laboratorios.html`, `laboratorios.scss`.
- Cinco páginas de área: Matemáticas, Ciencias, Ingeniería, Arte y Tecnología.
- Las cinco páginas de área tienen actualmente plantillas placeholder (`<p>... works!</p>`) y hojas SCSS vacías.
- La página principal importa los componentes compartidos Navbar, Hero, Card y Footer.

## 2. Elementos visuales que deben preservarse

### 2.1 Página principal

En `laboratorios.html` se observa:
- Navbar global.
- Componente Hero global.
- Sección `.steam-section`.
- Capa decorativa `.particles` con quince hojas flotantes.
- Encabezado `.steam-header`.
- Cuadrícula `.cards` con cinco tarjetas STEAM.
- Footer global.

### 2.2 Estilos de la página

`laboratorios.scss` define:
- Fondo degradado verde muy claro de la sección.
- Espaciado amplio vertical y horizontal.
- Encabezado centrado, tipografía y color de marca.
- Cuadrícula de cinco tarjetas de 240 px con distribución responsive.
- Partículas decorativas con opacidad y animación `wind`.
- Posiciones y duraciones individuales de las quince hojas.
- Ajustes responsive.

**Estos estilos no se deben sustituir ni reescribir como parte de un simple cambio de nombre.** Si se necesitan ajustes funcionales, deben hacerse con cambios acotados y sin alterar las reglas visuales existentes.

### 2.3 Hero compartido y fondo

El componente compartido `src/app/components/hero/hero.scss` usa:

`background-image: url("/assets/backgrounds/hero-banner.png")`

El archivo `public/assets/backgrounds/hero-banner.png` existe en la rama revisada. El componente Hero también define el overlay, alineación, tipografía, animación de entrada y botón.

El Hero no es específico del módulo Laboratorios. Su plantilla contiene textos genéricos de TELLUS y un botón sin acción visible en el código revisado. No se debe modificar globalmente para cambiar el título de una sola página, porque podría afectar otras zonas de la aplicación. Si posteriormente se requiere un título propio para Experiencias, debe resolverse mediante una configuración local o una composición específica que no altere el diseño compartido.

En el repositorio también existen otros fondos globales bajo `public/assets/backgrounds/`: `banner.png`, `afternoon-banner.png`, `dark-banner.png`, `light-banner.png`, `morning-banner.png` y `night-banner.png`. No se propone reemplazarlos.

### 2.4 Tarjetas compartidas

El componente `Card` recibe `icon`, `title` y `description`. Su SCSS define:
- Tarjeta blanca de 240 px de ancho y 430 px de altura mínima.
- Bordes verdes claros y esquinas redondeadas.
- Sombra, elevación al pasar el cursor y transición del icono.
- Botón verde con gradiente.

La plantilla presenta un botón «Explorar», pero el componente revisado no declara un evento ni una navegación. Por tanto, la apariencia de interacción existe, pero no se confirmó que las tarjetas naveguen a las rutas de cada área.

## 3. Rutas y navegación

En `src/app/app.routes.ts`:
- `/laboratorios` carga el componente principal.
- Existen rutas individuales `/matematicas`, `/ciencias`, `/ingenieria`, `/arte` y `/tecnologia`.
- Las cinco rutas apuntan a componentes placeholder.
- La ruta y el nombre del componente principal todavía se llaman Laboratorios.

En el menú global de `Navbar`, el elemento de navegación muestra «Laboratorios» y apunta a `/laboratorios`.

La transformación puede comenzar manteniendo la URL existente para evitar enlaces rotos y cambiando primero el nombre visible. Una eventual migración de URL debe considerar redirección y compatibilidad; no se recomienda hacerla de forma abrupta.

## 4. Hallazgos funcionales

1. La página actual funciona como landing de las cinco áreas STEAM, no como catálogo de experiencias individuales.
2. Las páginas de cada área son placeholders y no contienen funcionalidad educativa desarrollada.
3. Las tarjetas no tienen navegación conectada en el componente compartido revisado.
4. El Hero tiene un botón sin acción conectada en su plantilla.
5. No se observó todavía en este módulo un flujo de carga de ZIP/HTML, revisión administrativa, versiones ni publicación.
6. La página usa componentes compartidos; cualquier modificación de Hero, Card o Navbar puede afectar otras páginas de TELLUS. Deben evitarse cambios globales innecesarios.

## 5. Recomendación de evolución

La primera iteración debe ser conservadora:

- Mantener la ruta `/laboratorios` temporalmente.
- Cambiar la denominación visible a «Experiencias de Aprendizaje» solo en los puntos de interfaz que correspondan.
- Conservar intactos `laboratorios.scss`, los fondos, imágenes, animaciones y componentes visuales compartidos.
- Reutilizar la sección STEAM como clasificación/filtro del catálogo, permitiendo que una experiencia tenga varias áreas.
- Sustituir gradualmente el propósito de las tarjetas: de enlaces a páginas de área vacías a filtros o categorías del catálogo, sin cambiar su apariencia.
- Diseñar un catálogo de experiencias aprobadas y publicadas.
- Mantener el flujo de aportes, revisión y versionado separado de Biblioteca Viva.
- Antes de implementar carga de paquetes, revisar almacenamiento, seguridad de ejecución HTML, límites de archivos y reglas de acceso.

## 6. Archivos y activos bajo protección explícita

- `src/app/pages/laboratorios/laboratorios.html`
- `src/app/pages/laboratorios/laboratorios.scss`
- `src/app/components/hero/hero.html`
- `src/app/components/hero/hero.scss`
- `src/app/components/card/card.html`
- `src/app/components/card/card.scss`
- `src/app/components/navbar/navbar.scss` y la estructura del menú global.
- `public/assets/backgrounds/*`
- `public/assets/logo/*`

La protección significa que no se reemplazarán ni rediseñarán sin autorización. Los cambios funcionales futuros se harán con diffs pequeños, revisables y limitados.

## 7. Próxima auditoría técnica pendiente

Antes de programar la carga y ejecución de experiencias, revisar:
- Reglas y configuración de Firebase Storage (no se encontró `storage.rules` en la raíz consultada).
- Reglas Firestore para roles, autoría, estados editoriales y versiones.
- Servicios existentes de autenticación y perfiles.
- Estrategia de alojamiento y ejecución segura de paquetes HTML.
- Relación con los modelos existentes de `experiences`, `submissions`, `evaluations` y `feedback` de TELLUS Learning.

**Conclusión:** el módulo actual tiene una base visual que debe conservarse. Su estructura funcional es sencilla y las subpáginas por área están vacías; por eso la transformación más segura es convertir la landing STEAM en el acceso al catálogo de experiencias, conservando su diseño y evitando rediseñar componentes globales.
