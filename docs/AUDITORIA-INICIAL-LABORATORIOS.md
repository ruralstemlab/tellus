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

## 7. Decisión arquitectónica: integración con TELLUS Learning (SGA)

TELLUS Learning se concibe como el Sistema de Gestión del Aprendizaje (SGA) de la plataforma. Experiencias de Aprendizaje será un módulo especializado e independiente en su gestión de contenidos, paquetes HTML, catálogo, revisión editorial, publicación y versiones, pero integrado con el SGA para soportar el proceso académico.

La separación no significa aislamiento de datos. TELLUS Learning necesita consumir la información que las experiencias producen para registrar participación, resultados, evaluación, evidencias y seguimiento. A su vez, podrá proporcionar a una experiencia el contexto mínimo autorizado para iniciar una ejecución (por ejemplo, estudiante, actividad, grupo, grado, asignatura y periodo).

La integración debe realizarse mediante un contrato explícito y validado, sin que Experiencias de Aprendizaje escriba directamente en las colecciones internas del SGA ni dependa de sus modelos o servicios privados. El contrato deberá resolver como mínimo:

- Referencia a la experiencia publicada y a la versión ejecutada.
- Contexto académico enviado por el SGA.
- Identificación segura de sesión e intento.
- Formato de resultados estructurados y estado de ejecución.
- Entrega y almacenamiento de evidencias, incluidos PDF cuando sean pertinentes.
- Reintentos, duplicados, desconexiones y sincronización offline.
- Trazabilidad entre estudiante, actividad, experiencia, versión e intento.

La auditoría de los modelos y servicios existentes de TELLUS Learning debe determinar qué mecanismos de integración pueden reutilizarse. No se debe asumir que las colecciones actuales (`experiences`, `submissions`, `evaluations`, `feedback`, `progress`) son el almacenamiento propio de Experiencias de Aprendizaje. Tampoco se deben alterar ni romper los flujos actuales del SGA.

## 8. Próxima auditoría técnica pendiente

Antes de programar la carga, ejecución e integración, revisar:
- Reglas y configuración de Firebase Storage (no se encontró `storage.rules` en la raíz consultada).
- Reglas Firestore para roles, autoría, estados editoriales y versiones del nuevo módulo.
- Servicios existentes de autenticación y perfiles que puedan compartirse.
- Estrategia de alojamiento y ejecución segura de paquetes HTML.
- Modelos, servicios y reglas actuales de TELLUS Learning para definir una interfaz de integración sin acoplamiento interno.
- Formato de intercambio de contexto, resultados y evidencias entre los módulos.
- Persistencia local del avance por estudiante, reanudación en el mismo dispositivo y estrategia de sincronización con el SGA.
- Transmisión de eventos y avances parciales al SGA, además del paquete de resultados y evidencia final.
- Separación de vistas y permisos: experiencia pedagógica del estudiante frente a dashboard administrativo/estadístico del SGA.
- Exportación Excel de datos para docentes/investigadores autorizados; no debe ser requisito ni mostrarse como tarea al estudiante.
- Diseño del dashboard estadístico y evaluativo con filtros, agregaciones, comparaciones válidas y trazabilidad de instrumento, periodo, población y versión.
- Representación estructurada de diagnóstico, misiones aprobadas, desbloqueo de laboratorios, progreso real, evaluación final y dimensiones del radar asociadas al referente ICFES.
- Generación y transferencia del informe PDF como evidencia integral, además de los resultados estructurados.
- Diseño de ajustes DUA/PIAR y tratamiento confidencial de los datos estrictamente necesarios.

**Conclusión:** el módulo actual tiene una base visual que debe conservarse. Su estructura funcional es sencilla y las subpáginas por área están vacías; por eso la transformación más segura es convertir la landing STEAM en el acceso al catálogo de experiencias, conservando su diseño y evitando rediseñar componentes globales. La nueva funcionalidad será propia, pero se integrará con TELLUS Learning como SGA mediante un contrato de datos que permita aprovechar resultados y evidencias dentro del seguimiento académico.


## 9. Auditoría técnica del punto 2: Firebase, autenticación, perfiles y TELLUS Learning

**Fuente:** archivos de la rama `main` consultados el 3 de diciembre de 2026. Es una revisión estática del código y la configuración versionada; no se ejecutaron pruebas contra el proyecto Firebase desplegado ni se inspeccionaron las reglas activas desde la consola.

### 9.1 Firebase y almacenamiento

`src/environments/firebase.config.ts` inicializa y exporta Firebase App, Authentication (`auth`), Firestore (`db`) y Storage (`storage`). El proyecto configurado es `tellus-2d8ea`.

`firebase.json` declara Firestore (base de datos, ubicación, reglas e índices), pero no declara configuración de Storage ni un archivo de reglas para ese servicio. En la raíz consultada no aparece `storage.rules`. La inicialización de Storage no demuestra que exista un flujo de carga ni permite conocer las reglas activas en Firebase Console. En el código revisado no se identificó un servicio de carga de paquetes ZIP/HTML. **Pendiente:** verificar bucket y reglas efectivamente desplegadas antes de habilitar cargas.

### 9.2 Autenticación y perfiles

Archivos revisados: `auth.service.ts`, `user-profile.model.ts`, `profile.service.ts`, `user.service.ts` y `admin.guard.ts`.

- Firebase Authentication implementa registro con correo/contraseña, login, logout y recuperación de contraseña.
- `AuthService` expone `user$` y `authReady$` para conocer la sesión y su restauración.
- El perfil se guarda en `users/{uid}` en Firestore. Los roles definidos son `student`, `teacher` y `admin`.
- `ProfileService` observa la sesión y recupera el perfil mediante `UserService`.
- El registro acepta un rol como parámetro, incluso `admin`, pero las reglas Firestore solo permiten autocrear el perfil con rol `student` o `teacher`. El alta administrativa debe realizarse por un procedimiento privilegiado, nunca desde el formulario público.
- La regla de actualización del perfil impide cambiar UID y rol, pero no limita expresamente los demás campos editables. El propietario podría modificar, entre otros, `active`; además, las funciones de rol no comprueban ese estado. Se recomienda restringir campos editables y reservar activación/desactivación a administración.
- `adminGuard` permite acceso de interfaz desde `localhost` como modo de desarrollo. Es un bypass de navegación, no debe considerarse autorización de datos: las reglas de Firestore deben proteger cada operación sensible.

### 9.3 Modelo y servicios actuales de TELLUS Learning

La carpeta `src/app/pages/tellus-learning/` contiene modelos/servicios para `experiences`, `moments`, `stages` (legado), `activities`, `resources`, `submissions`, `evaluations`, `feedback`, estado local (`LearningState`) y progreso calculado (`Progress`).

Los modelos actuales contemplan objetivos, área/asignatura, grado, estructura, enfoque, requisitos tecnológicos, momentos, actividades, intentos, evidencias tipadas, puntajes, criterios y retroalimentación. Las actividades admiten cuestionarios, preinformes, laboratorio físico, simulación, análisis de datos, evaluación y reflexión.

**Lectura arquitectónica:** TELLUS Learning ya tiene estructura de experiencias, momentos y actividades, lo que explica su orientación tipo Classroom. No debemos trasladar ese constructor a Experiencias de Aprendizaje. Como el usuario ha definido TELLUS Learning como SGA, sí deben aprovecharse sus capacidades de gestión académica para asignar, recibir resultados y hacer seguimiento de experiencias interactivas externas, mediante un contrato explícito.

### 9.4 Persistencia local y sincronización

`learning-state.service.ts` guarda el estado en `localStorage` bajo el prefijo `tellus.learning-state.`. La clave se construye solo con `experienceId`, no incorpora `studentId`, grupo ni intento. En `LearningState`, `studentId` es opcional.

El servicio guarda estados M1–M6, actualiza `updatedAt` y contempla versión de esquema. Su comentario indica que la persistencia actual es local y que Firestore sería una etapa futura. No se observa sincronización remota ni cola de eventos pendientes en ese servicio. Existe `resetAll()`, pero el `AuthService.logout()` revisado no lo invoca.

**Riesgo prioritario:** en un dispositivo compartido, estudiantes distintos que usen la misma experiencia en el mismo navegador pueden recuperar el mismo estado local. Antes de conectar identidades reales, la persistencia debe aislarse por usuario/sesión e intento, y definirse qué ocurre al cerrar sesión, especialmente si quedan datos pendientes de sincronización.

`localStorage` por sí solo no recupera avances en otro dispositivo/navegador ni después de borrar los datos del sitio. La sincronización y resolución de conflictos aún deben diseñarse.

### 9.5 Progreso, entregas y analítica

El modelo `Progress` declara que inicialmente el progreso no se persiste en Firestore y que se calcula desde momentos, actividades, entregas e interacciones. En los servicios consultados no se identificó un servicio dedicado a persistir ese modelo.

Sí existen modelos y servicios CRUD para `submissions`, `evaluations` y `feedback`. Las entregas aceptan tipos de evidencia que incluyen simulación y laboratorio físico; las evaluaciones contemplan criterios y puntajes; la retroalimentación contempla visibilidad para estudiante, docente o privada.

Estos componentes aportan conceptos reutilizables, pero no constituyen aún el contrato analítico que requieren las experiencias HTML. Falta normalizar eventos parciales, diagnóstico, misiones superadas, bloqueos/desbloqueos, progreso, evaluación final, dimensiones ICFES, versión de experiencia e identificador de intento.

### 9.6 Reglas Firestore: observaciones

Archivo revisado: `firestore.rules`.

- `experiences`: lectura pública si está publicada; docentes/admin leen registros no publicados. Docentes/admin crean; el docente propietario o admin actualiza/elimina.
- `stages` y `activities`: cualquier usuario autenticado lee; docentes/admin escriben.
- `resources`: usuarios autenticados leen; docentes/admin crean; propietario docente/admin actualizan o eliminan.
- `answerKeys`: solo docentes/admin leen y escriben.
- `submissions`: estudiante lee las propias y crea en nombre propio; docentes/admin tienen acceso ampliado.
- `evaluations`: estudiante lee las propias; docentes/admin escriben.
- `feedback`: estudiante lee solo la retroalimentación propia con visibilidad `student`; docentes/admin escriben.
- `progress`: estudiante lee, crea y actualiza documentos propios; docentes/admin tienen acceso ampliado.

Riesgos a tratar antes de ampliar el uso:

1. El estudiante puede crear/actualizar su documento `progress`; si se usa como fuente de verdad estadística, el cliente podría alterar el progreso.
2. El estudiante puede actualizar su `submission` propia mientras ciertos campos de evaluación permanezcan intactos; falta limitar exhaustivamente campos modificables y validar relaciones con actividad/experiencia.
3. El docente propietario puede actualizar el documento completo de `experiences`; las reglas no reservan explícitamente la transición a publicado al administrador, como exige el flujo editorial acordado para el nuevo módulo.
4. `activities` y `stages` permiten lectura a cualquier usuario autenticado sin comprobar asignación o pertenencia a experiencia.
5. Las funciones de rol confían en el campo `role` del perfil Firestore. Debe reforzarse la protección del perfil y la autorización de operaciones críticas.

Son observaciones de las reglas versionadas en GitHub; deben validarse con Firebase Emulator y contrastarse con las reglas realmente desplegadas.

### 9.7 Reutilización y separación

**Reutilizable como infraestructura compartida:** Firebase App, Authentication, restauración de sesión, perfiles/roles después de reforzar controles, Firestore y Storage después de verificar reglas. Del SGA pueden aprovecharse conceptos de asignación, entregas, evaluación, retroalimentación y reportes.

**No reutilizar como arquitectura interna de Experiencias de Aprendizaje:** el constructor por momentos/actividades como plantilla obligatoria, los flujos tipo Classroom, la persistencia local actual sin aislamiento por estudiante ni sincronización, y las reglas actuales de progreso como fuente suficiente de resultados estadísticos confiables.

El nuevo módulo tendrá catálogo editorial, paquetes y versiones propios. El intercambio con el SGA será mediante un contrato de lanzamiento y devolución de datos, sin escritura directa del paquete HTML en las colecciones internas del SGA.

### 9.8 Pendientes para cerrar el punto 2

1. Verificar en Firebase Console las reglas reales de Storage y el estado del bucket.
2. Probar reglas Firestore con Firebase Emulator o pruebas automatizadas de autorización.
3. Revisar pantallas y flujos del SGA para distinguir lo operativo de lo que solo existe como modelo/servicio.
4. Confirmar el comportamiento actual en dispositivos compartidos.
5. Diseñar identidad de intento, aislamiento local y sincronización offline.
6. Definir validación confiable de los datos que remite el paquete HTML; el navegador no debe ser la autoridad de resultados evaluativos.
7. Definir acceso a datos individuales, agregados y exportaciones Excel por rol.

**Conclusión del punto 2:** la plataforma dispone de autenticación, perfiles, Firestore, Storage inicializado y modelos/servicios amplios en TELLUS Learning. Sin embargo, no existe todavía integración completa de experiencias HTML con el SGA ni sincronización remota del estado local. Los riesgos prioritarios son la identificación del estudiante en localStorage, la validación confiable de resultados, las reglas de autorización y la ausencia de configuración versionada de Storage. Esta auditoría no modificó código funcional ni reglas.


## 10. Hallazgo crítico adicional: aislamiento de expedientes por cuenta en dispositivos compartidos

**Origen del hallazgo:** aclaración funcional del responsable del proyecto, 3 de diciembre de 2026, contrastada con el código versionado consultado en esta rama. Cada estudiante dispone de una cuenta propia de TELLUS y varios estudiantes pueden utilizar sucesivamente el mismo dispositivo.

### 10.1 Causa técnica confirmada en el código revisado

En `src/app/pages/tellus-learning/services/learning-state.service.ts`:

- La clave de almacenamiento se construye únicamente con el prefijo `tellus.learning-state.` y el `experienceId`.
- No incorpora el UID autenticado ni un identificador de intento.
- El modelo `LearningState` declara `studentId` como opcional.
- El servicio carga, modifica y guarda el mismo estado local por experiencia, sin comprobar que corresponda al usuario autenticado.
- `resetAll()` elimina todas las claves del prefijo, por lo que no debe utilizarse como mecanismo indiscriminado de cambio de estudiante: podría destruir avances locales pendientes de sincronización.
- La persistencia descrita en el servicio es `localStorage`; no se observó sincronización de ese estado con Firestore.

En `src/app/core/auth/auth.service.ts`, `logout()` ejecuta `signOut(auth)`, pero no coordina el guardado/sincronización del estado pedagógico antes de cerrar sesión ni invoca un cierre seguro del contexto de aprendizaje.

**Conclusión:** el estado local puede sobrevivir al cambio de cuenta y volver a cargarse para otro usuario en el mismo navegador. Este comportamiento es compatible con el incidente de contaminación cruzada descrito por el responsable del proyecto.

### 10.2 Riesgos de autorización confirmados en las reglas versionadas

En `firestore.rules`:

- Las funciones `isAdmin()`, `isTeacher()` e `isStudent()` consultan el rol del perfil, pero no verifican que el perfil esté activo.
- El propietario de `users/{userId}` puede actualizar campos distintos de `uid` y `role`, incluido potencialmente `active`.
- Las reglas de `submissions` permiten al estudiante actualizar campos no enumerados expresamente, siempre que se conserven algunos campos protegidos.
- Las reglas de `progress` permiten al estudiante crear y actualizar su documento propio, pero no validan una lista cerrada de campos ni la inmutabilidad de todos los metadatos académicos.
- La autorización de lectura de colecciones académicas debe validarse junto con las consultas reales del cliente y con pruebas de reglas; no basta con filtrar datos en la interfaz.

Estos hallazgos son una revisión estática del archivo versionado. No prueban por sí solos qué reglas están desplegadas actualmente en Firebase Console.

### 10.3 Comportamiento obligatorio de cambio de estudiante

Como cada estudiante tiene cuenta propia, el cambio de estudiante debe realizarse mediante cambio de cuenta autenticada, no mediante un nombre introducido manualmente ni mediante un simple reinicio de pantalla.

Flujo requerido:

1. Bloquear nuevas interacciones mientras se prepara el cambio de cuenta.
2. Guardar el estado actual en una cola local identificada por UID, experiencia, intento y versión.
3. Sincronizar el expediente con Firestore y confirmar la escritura antes de cerrar sesión, cuando exista conectividad.
4. Si no hay conectividad, conservar los cambios pendientes bajo el UID propietario, marcar claramente que no están sincronizados y no permitir que otra cuenta los lea o los sobrescriba.
5. Cerrar el contexto en memoria del estudiante actual y ejecutar el cierre de sesión de Firebase Authentication.
6. Esperar a que Firebase confirme el cambio de identidad y cargar exclusivamente la caché y los expedientes del nuevo UID autenticado.
7. Crear un intento nuevo cuando el estudiante inicia por primera vez, o recuperar únicamente su propio intento cuando reanuda la experiencia.
8. Generar informes y evidencias consultando el expediente persistido del UID autenticado y el intento seleccionado, nunca un estado global del navegador.

El botón visible «Estudiante nuevo» debe iniciar este flujo. No debe borrar expedientes ni utilizar `resetAll()` para separar usuarios.

### 10.4 Identidad y claves de aislamiento

La identidad de cada ejecución debe vincular, como mínimo:

- `studentId`: UID de Firebase Authentication, obtenido de la sesión autenticada.
- `experienceId`: identificador de la experiencia publicada.
- `attemptId`: identificador único del intento del estudiante.
- `version`: versión exacta del paquete ejecutado.

La clave local debe estar namespaced por UID, experiencia e intento. El cliente no puede decidir libremente el propietario de un expediente: Firestore debe contrastar `studentId` con `request.auth.uid` y aplicar autorización también a lecturas, escrituras y consultas. Los identificadores enviados por el cliente no son prueba de identidad.

### 10.5 Límites de la corrección y estrategia

La arquitectura acordada para Experiencias de Aprendizaje es independiente del modelo interno de TELLUS Learning. Por tanto:

- La nueva implementación tendrá sus propios modelos, servicios, colecciones y reglas para expedientes e intentos.
- Compartirá Firebase Authentication y los perfiles/roles como infraestructura de identidad.
- No reutilizará el estado global de `LearningStateService` ni las colecciones académicas del SGA como almacenamiento interno del nuevo módulo.
- La integración futura con TELLUS Learning consumirá resultados mediante el contrato acordado, sin acoplar los modelos internos.
- Las correcciones a TELLUS Learning existente se tratarán como una intervención separada, con análisis de impacto y pruebas de regresión; no se cambiará ese flujo de forma colateral durante la construcción del nuevo módulo.

### 10.6 Pruebas de aceptación obligatorias

Antes de habilitar el módulo para estudiantes, se deben verificar al menos estos escenarios con Firebase Emulator y pruebas funcionales:

1. Estudiante A guarda un avance, cierra sesión y Estudiante B ingresa desde el mismo navegador: B no ve ni modifica ningún dato de A.
2. Estudiante A vuelve a ingresar: recupera exactamente su propio avance.
3. A y B realizan la misma experiencia: sus intentos, respuestas, diagnósticos, evaluaciones, evidencias y PDF quedan separados.
4. El estudiante B intenta leer o modificar un documento de A cambiando el ID en la petición: Firestore deniega la operación.
5. Se interrumpe la conexión durante el guardado: los cambios pendientes permanecen asociados a A y no se mezclan con B.
6. Se cierra la pestaña o se recarga el navegador durante un intento: el sistema recupera el último estado confirmado y advierte sobre cualquier cambio pendiente.
7. El botón «Estudiante nuevo» no elimina el expediente ni los intentos previos.
8. Un usuario inactivo no puede operar como estudiante, docente ni administrador.
9. Los informes PDF se generan exclusivamente a partir del expediente y del intento correctos.
10. Las reglas desplegadas en Firebase Console coinciden con las reglas revisadas y probadas desde el repositorio.

**Estado:** causa del aislamiento local confirmada por inspección estática; corrección de código, reglas, sincronización y pruebas aún pendiente. No se han modificado archivos funcionales ni reglas de Firebase en esta etapa.
