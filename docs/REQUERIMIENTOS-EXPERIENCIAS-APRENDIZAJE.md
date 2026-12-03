# Requerimientos funcionales y pedagógicos
## Experiencias de Aprendizaje — Rural STEAM Lab / TELLUS

**Estado:** Documento base de definición.  
**Rama de trabajo:** `feature/experiencias-aprendizaje`  
**Alcance de esta entrega:** documentación y preparación. No se modifican componentes, rutas, estilos, fondos ni funcionalidades existentes.

---

## 1. Propósito

Transformar el módulo actualmente denominado **Laboratorios** en **Experiencias de Aprendizaje**, conservando su identidad visual y simplificando radicalmente su funcionamiento.

El módulo será un catálogo y entorno de ejecución de experiencias educativas interactivas, principalmente paquetes HTML independientes (HTML, CSS, JavaScript y recursos asociados), como GEOLAB.

No se pretende construir otro LMS, MOOC ni duplicar TELLUS Learning. La prioridad es permitir que estudiantes y docentes creen, aporten, carguen y utilicen experiencias sin obligarlos a construir una estructura técnica compleja.

## 2. Principios y decisiones acordadas

1. **Biblioteca Viva permanece intacta.** No se rediseña, reemplaza ni modifica como parte de esta iniciativa.
2. El módulo **Laboratorios** evolucionará a **Experiencias de Aprendizaje**.
3. Se preservan los fondos, banners, imágenes, paleta, transparencias, tarjetas, animaciones, composición y demás elementos visuales existentes. Los cambios visuales requieren autorización expresa.
4. Estudiantes y docentes podrán aportar experiencias.
5. El administrador decide si un aporte se publica.
6. El autor podrá recibir observaciones, corregir y volver a cargar una versión.
7. Una experiencia podrá clasificarse en una o varias áreas STEAM: Matemáticas, Ciencias, Ingeniería, Arte y Tecnología.
8. El contenido interactivo principal será un paquete HTML independiente.
9. No será obligatorio convertir cada experiencia en un MOOC, ni crear momentos, etapas o cuestionarios complejos dentro de TELLUS Learning.
10. **TELLUS Learning es el SGA** y debe poder utilizar las experiencias como recursos de aprendizaje dentro de sus procesos académicos. Experiencias de Aprendizaje mantiene su propio catálogo, autoría, revisión, publicación, paquetes y versiones; TELLUS Learning puede seleccionar y lanzar una experiencia, proporcionarle el contexto académico necesario y recibir los resultados y evidencias estructuradas. La integración es necesaria para el flujo académico, pero no convierte Experiencias de Aprendizaje en un Classroom ni hace que dependa de la arquitectura interna de TELLUS Learning.
11. Biblioteca Viva conserva su función de vitrina pública de producciones estudiantiles. Una evidencia académica no se publica automáticamente en Biblioteca Viva.

## 3. Participantes y permisos

### 3.1 Autor
Puede ser estudiante o docente autenticado.

- Consultar el instructivo y los requisitos de publicación.
- Crear y enviar un aporte.
- Cargar el paquete HTML y completar la ficha pedagógica.
- Consultar el estado de su aporte.
- Leer la retroalimentación administrativa.
- Corregir y reenviar una nueva versión.
- Consultar el historial de sus versiones y decisiones.

### 3.2 Administrador
Tiene la decisión editorial final.

- Consultar aportes pendientes y publicados.
- Abrir y probar el paquete antes de aprobarlo.
- Revisar la ficha pedagógica y la alineación curricular.
- Aprobar y publicar.
- Devolver para mejoras con observaciones específicas.
- Rechazar, editar metadatos, despublicar, archivar o eliminar según corresponda.
- Consultar historial de versiones, revisión y publicación.

La aprobación de publicación es una acción exclusiva del administrador.

## 4. Flujo editorial propuesto

Estados funcionales iniciales:

- **Borrador:** el autor prepara el aporte.
- **Pendiente de revisión:** el autor lo envió.
- **En revisión:** el administrador lo está evaluando.
- **Requiere mejoras:** se devuelve con retroalimentación.
- **Reenviada:** el autor cargó una versión corregida.
- **Aprobada:** el administrador autorizó su publicación.
- **Publicada:** está disponible en el catálogo.
- **Rechazada:** no se autoriza su publicación.
- **Archivada:** se retira del catálogo conservando, cuando corresponda, el historial.

Se debe conservar el historial de versiones para poder comparar correcciones y recuperar una versión anterior cuando sea necesario. La eliminación definitiva debe tratarse con cuidado para no perder trazabilidad ni evidencias asociadas.

## 5. Catálogo y clasificación STEAM

Cada experiencia podrá asociarse con una o varias áreas:

- Matemáticas.
- Ciencias.
- Ingeniería.
- Arte.
- Tecnología.

La clasificación múltiple es necesaria para propuestas interdisciplinarias. Por ejemplo, GEOLAB puede relacionar Matemáticas, Ingeniería y Tecnología.

El catálogo debe permitir reconocer la experiencia por su título, descripción, áreas STEAM, grado y otros metadatos pedagógicos definidos.

## 6. Ficha pedagógica y alineación curricular

La ficha no debe limitarse al tema. Debe permitir identificar el contexto curricular y justificar la relación entre la experiencia y los referentes aplicables del Ministerio de Educación Nacional (MEN).

Campos mínimos acordados:

- Título y descripción.
- Área o áreas STEAM.
- Área/asignatura curricular.
- Tema.
- Grado.
- Periodo académico.
- Docente responsable.
- Institución educativa.
- Objetivos de aprendizaje.
- Derechos Básicos de Aprendizaje (DBA) relacionados, cuando existan para el área y grado.
- Estándares Básicos de Competencias (EBC) aplicables.
- Otros referentes curriculares pertinentes y vigentes, cuando corresponda.
- Explicación de cómo las actividades y evaluaciones evidencian los aprendizajes previstos.

La identificación de DBA y EBC debe corresponder al área y grado pertinentes. No se deben inventar códigos, enunciados ni correspondencias. El autor declara la alineación y el administrador la revisa durante la curaduría.

## 7. Estructura pedagógica de la experiencia

La experiencia debe ofrecer una secuencia reconocible y coherente. Su presentación y profundidad podrán adaptarse al área STEAM y al grado.

### 7.1 Identificación del estudiante
La experiencia debe contemplar los datos académicos acordados:

- Nombre del estudiante.
- Institución educativa.
- Grado.
- Nombre del profesor.
- Periodo académico.

Se debe evitar solicitar datos personales que no sean necesarios para el propósito educativo.

### 7.2 Diagnóstico inicial

Instrumento de entrada que registra el desempeño del estudiante antes de desarrollar la ruta de aprendizaje. Sus resultados deben quedar asociados a las dimensiones, competencias o componentes evaluados para que puedan compararse posteriormente con la evaluación final.

### 7.3 Contenidos de aprendizaje

Desarrollo conceptual, explicaciones, ejemplos, recursos y contextualización de los saberes que se trabajarán.

### 7.4 Misiones y desbloqueo progresivo

Las misiones son etapas de aprendizaje con condiciones de cumplimiento. En las experiencias que adopten este mecanismo, el estudiante debe superar las misiones requeridas para desbloquear el acceso a los laboratorios virtuales. El sistema debe registrar el cumplimiento de cada misión y respetar las reglas de avance definidas por el autor; no debe permitir saltar etapas que sean prerrequisitos pedagógicos.

### 7.5 Laboratorios virtuales y barra de progreso

Espacios interactivos en los que el estudiante pueda modificar variables, experimentar, observar resultados y analizar relaciones. Deben responder a los objetivos de aprendizaje y funcionar dentro de la experiencia HTML.

La interfaz debe mostrar el avance de la experiencia desde el inicio hasta la finalización. La barra de progreso debe reflejar etapas realmente completadas, no solo tiempo transcurrido o navegación por pantallas. El estado de desbloqueo de laboratorios y misiones debe mantenerse coherente con el avance guardado.

### 7.6 Persistencia, continuidad y aislamiento por cuenta

Cada estudiante ingresa con su propia cuenta de TELLUS. El avance académico debe quedar asociado al UID autenticado de Firebase Authentication, a la experiencia, a la versión del paquete y a un intento individual. El nombre escrito o seleccionado en una pantalla nunca sustituye la identidad autenticada.

El dispositivo y el navegador pueden ser compartidos por varios estudiantes. Por tanto, la persistencia local debe funcionar como caché aislada por UID, experiencia, intento y versión; nunca puede utilizar una clave global basada únicamente en el identificador de experiencia. La fuente persistente del expediente será Firestore, con reglas que contrasten el propietario del documento con `request.auth.uid`.

Al cambiar de estudiante mediante el botón «Estudiante nuevo», el sistema debe guardar y sincronizar el expediente del usuario actual, cerrar su contexto y su sesión de Firebase Authentication, y permitir el ingreso con la cuenta del siguiente estudiante. El botón no borra expedientes ni elimina avances previos. Al regresar, cada estudiante recupera únicamente sus propios intentos.

Si no hay conectividad, los cambios pendientes se conservan en una cola local namespaced por UID e intento, con estado de sincronización explícito. No se permite que otra cuenta lea, sobrescriba o absorba esos cambios. El sistema no debe cerrar o cambiar de cuenta silenciosamente si existen escrituras pendientes sin conservar de forma segura.

La aplicación debe gestionar cambios de versión del paquete, integridad del estado y recuperación tras recarga o cierre de pestaña. Debe distinguir con claridad entre datos confirmados en Firestore y datos que siguen pendientes en el dispositivo. La recuperación en otro dispositivo depende de los datos efectivamente sincronizados con Firestore.

### 7.7 Reto o evaluación final

Al completar la secuencia requerida, el estudiante realiza un reto final o evaluación de salida. Debe medir dimensiones comparables con el diagnóstico inicial para permitir el análisis antes-después. La experiencia puede establecer criterios de logro y finalización propios, documentados en sus metadatos pedagógicos.

### 7.8 Informe PDF y retroalimentación diferenciada

Al finalizar, la experiencia debe generar un informe PDF estructurado que documente el proceso y sus resultados. Este informe está dirigido al estudiante y debe presentar información comprensible, pedagógica y útil para orientar su aprendizaje. No debe exponer metadatos técnicos, tablas estadísticas internas ni controles de análisis reservados al docente o administrador. Como mínimo debe presentar:

- Identificación académica mínima del estudiante y referencia de la experiencia.
- Resultado del diagnóstico inicial.
- Cumplimiento de las misiones y condiciones de desbloqueo alcanzadas.
- Progreso registrado durante la experiencia y estado de los laboratorios.
- Resultado del reto o evaluación final.
- Comparación antes-después en las dimensiones que efectivamente se midieron.
- Diagrama de radar con los componentes específicos evaluados, utilizando la denominación y estructura del referente ICFES que corresponda a esa experiencia.
- Retroalimentación particular y diferenciada según fortalezas, dificultades y resultados observados.
- Recomendaciones concretas para continuar el aprendizaje.

El radar no debe usar componentes genéricos si la experiencia declara componentes específicos. Las dimensiones del diagnóstico y de la evaluación final deben ser comparables y estar documentadas. No se deben inventar puntuaciones ni presentar como medido aquello que no se evaluó. La comparación describe progreso observado; por sí sola no demuestra causalidad.

El PDF es una evidencia del proceso completo, no solamente un comprobante de que el estudiante ingresó o terminó la actividad.

### 7.9 Separación entre experiencia del estudiante y analítica institucional

La interfaz que utiliza el estudiante debe mantenerse sencilla y centrada en el aprendizaje. No debe mostrar archivos Excel, metadatos técnicos, matrices de datos, identificadores internos, indicadores estadísticos administrativos ni herramientas de análisis que no necesita para desarrollar la experiencia.

La experiencia debe transmitir a TELLUS Learning tanto los avances parciales como los resultados finales en formato estructurado. Los datos detallados se utilizarán en el SGA para seguimiento, evaluación y análisis estadístico. La descarga de Excel se conserva como herramienta de trabajo para docentes, investigadores y administradores autorizados; no será una tarea que se imponga al estudiante.

### 7.10 Dashboard estadístico y evaluativo del SGA

TELLUS Learning debe disponer de un dashboard de acceso restringido a los roles institucionales autorizados. Este panel permitirá consultar, analizar y exportar la información que producen las experiencias, por ejemplo:

- Resultados del diagnóstico inicial y de la evaluación final.
- Cumplimiento de misiones y condiciones de desbloqueo.
- Progreso parcial y final de los laboratorios.
- Tiempos, intentos y estados de ejecución cuando la experiencia los registre y sean pertinentes.
- Resultados por dimensión, competencia o componente específico evaluado.
- Comparaciones antes-después por estudiante, grupo, grado, curso o experiencia, según permisos y calidad de los datos.
- Distribuciones, promedios, frecuencias, variabilidad y otros estadísticos apropiados al tipo de variable y al tamaño de la muestra.
- Exportación de datos a Excel para análisis estadístico, investigación y elaboración de informes.

El dashboard debe distinguir datos individuales de resultados agregados, aplicar controles de acceso y evitar que los datos sensibles o la información PIAR se expongan a usuarios no autorizados. Los indicadores deben mostrar qué población, periodo, instrumento y versión de experiencia sustentan cada resultado. No se deben mezclar dimensiones o versiones no comparables sin advertirlo.


## 7.11 Filosofía pedagógica transversal: aprender haciendo, jugando y experimentando

La filosofía descrita en esta sección es el estándar común de todas las Experiencias de Aprendizaje de TELLUS, no una característica opcional ni exclusiva de una experiencia o asignatura.

**Principio rector:** aprender haciendo, jugando, experimentando y resolviendo problemas; evaluar para comprender el progreso y retroalimentar para mejorar.

La secuencia pedagógica común comprende:

1. **Diagnosticar:** reconocer conocimientos, habilidades y competencias de entrada.
2. **Preparar:** ofrecer contenidos, explicaciones, ejemplos y recursos para construir los aprendizajes necesarios.
3. **Desafiar:** proponer misiones y retos progresivos con criterios de logro y desbloqueo.
4. **Experimentar y jugar:** permitir que el estudiante aprenda mediante simuladores, videojuegos educativos, laboratorios virtuales, retos interactivos, exploración de variables, toma de decisiones, resolución de problemas y otras formas de interacción lúdica y experimental.
5. **Acompañar:** registrar el avance, mostrar el progreso y permitir reanudar el trabajo en el mismo dispositivo; sincronizar con el SGA cuando exista conectividad.
6. **Evaluar:** aplicar un reto final o evaluación de salida alineada con las dimensiones que se diagnosticaron.
7. **Retroalimentar:** comparar resultados, identificar fortalezas y dificultades y ofrecer recomendaciones particulares y diferenciadas.
8. **Documentar:** generar la evidencia final para el estudiante y transmitir los datos parciales y finales a TELLUS Learning para el seguimiento y análisis autorizado.

La secuencia es un marco pedagógico común, no una plantilla rígida de pantallas. Cada experiencia podrá organizar las actividades de manera pertinente a su disciplina, edad, objetivos y metodología. El juego puede ser el medio principal para aprender y no debe tratarse únicamente como recompensa o actividad recreativa al final.

Todas las experiencias deberán ofrecer datos compatibles con el modelo analítico del SGA, aunque sus mecánicas, contenidos, instrumentos, misiones y laboratorios sean diferentes.

## 8. Inclusión, DUA y PIAR

Las experiencias deben considerar el Diseño Universal para el Aprendizaje (DUA) desde su diseño y contemplar los ajustes razonables que correspondan a estudiantes con Plan Individual de Ajustes Razonables (PIAR). Aunque las experiencias desarrolladas hasta ahora no hayan implementado todavía esta adaptación, el módulo debe incorporarla como requisito de diseño y evolución; no debe quedar como una nota opcional para una etapa indefinida.

Se deben prever alternativas de acceso y participación en:

- Contenidos y explicaciones.
- Interfaz y navegación.
- Instrucciones y actividades.
- Controles de laboratorios virtuales.
- Misiones, retos y tiempos.
- Instrumentos y formas de respuesta en las evaluaciones.
- Retroalimentación e informe de resultados.

Los ajustes deben respetar las necesidades y orientaciones establecidas en el PIAR del estudiante y las decisiones de la institución. No se debe asumir un diagnóstico ni reducir automáticamente los objetivos de aprendizaje.

La información relacionada con PIAR es sensible: debe manejarse con acceso restringido, minimización de datos y confidencialidad. No debe exponerse en el catálogo público ni en Biblioteca Viva. La experiencia no debe necesitar conocer o almacenar diagnósticos clínicos para ofrecer opciones de accesibilidad.

## 9. Formato y carga de experiencias

El formato principal será un paquete web independiente que podrá incluir:

- `index.html`.
- Hojas de estilo CSS.
- Archivos JavaScript.
- Imágenes, audio, video, fuentes y otros recursos necesarios.

La propuesta técnica inicial es recibir un archivo ZIP, validarlo y alojarlo como paquete independiente (por ejemplo, mediante Firebase Storage), para ejecutarlo en un entorno aislado. Esta es una orientación para evaluar en la auditoría técnica; no constituye todavía una decisión de implementación definitiva.

No se debe almacenar indiscriminadamente el código HTML completo en documentos de Firestore. Deben estudiarse tamaño, seguridad, versionado, validación de archivos y aislamiento de ejecución antes de implementar.

## 10. Integración con TELLUS Learning (SGA) y Biblioteca Viva

### 10.1 Responsabilidades de Experiencias de Aprendizaje

- Gestionar el catálogo de experiencias y sus áreas STEAM.
- Administrar aportes, autoría, revisión, aprobación, publicación y versionado.
- Alojar y ejecutar de forma segura los paquetes interactivos.
- Definir qué datos de entrada requiere cada experiencia y qué resultados puede devolver.
- Producir resultados y evidencias en formatos estructurados y, cuando corresponda, documentos descargables.

### 10.2 Responsabilidades de TELLUS Learning

TELLUS Learning es el Sistema de Gestión del Aprendizaje (SGA). Desde allí, el docente podrá seleccionar una experiencia publicada e incorporarla a un proceso académico. TELLUS Learning será responsable de la asignación y del seguimiento académico: grupos, estudiantes, actividades, plazos, registro de participación, evaluación y reportes.

Al iniciar una experiencia desde el SGA, podrá entregarle un contexto mínimo y autorizado, por ejemplo identificadores de estudiante y actividad, grupo, grado, asignatura y periodo. Al finalizar, la experiencia deberá poder devolver resultados estructurados, estado de realización y evidencias asociadas para que TELLUS Learning los registre y utilice en el seguimiento académico.

### 10.3 Contrato de integración

La integración debe diseñarse como un contrato explícito entre ambos módulos, independiente de sus modelos internos. Antes de programar se deben definir:

- Cómo TELLUS Learning identifica y referencia una experiencia publicada y una versión concreta.
- Qué contexto académico puede enviar al iniciar la experiencia y con qué permisos.
- Cómo se identifica de forma segura la sesión o intento del estudiante.
- Qué estructura común tendrán los resultados: objetivos o dimensiones evaluadas, puntuaciones, respuestas o indicadores pertinentes, fechas, estado y metadatos necesarios.
- Cómo se devuelve y almacena la evidencia completa, incluido el PDF orientado al estudiante con diagnóstico, misiones, progreso, laboratorios, evaluación final, comparación antes-después, radar ICFES y retroalimentación diferenciada.
- Cómo se transmiten avances parciales y resultados finales como datos estructurados para el dashboard estadístico y evaluativo del SGA.
- Cómo se conserva el estado local de la experiencia y cómo se sincronizan con el SGA los resultados y evidencias, sin perder avances cuando hay desconexiones.
- Cómo se separan los datos visibles al estudiante de los metadatos e indicadores de gestión reservados a roles autorizados.
- Cómo se gestionan reintentos, interrupciones, duplicados, errores de conexión y experiencias offline.
- Cómo se preserva la trazabilidad entre estudiante, actividad del SGA, versión de experiencia e intento realizado.

La experiencia no debe escribir directamente en las colecciones internas de TELLUS Learning ni depender de sus servicios privados. La comunicación debe pasar por una interfaz o mecanismo acordado, con autenticación, autorización y validación. Tampoco se deben duplicar en Experiencias de Aprendizaje las funciones generales del SGA.

El PDF es una posible evidencia académica, no necesariamente el único formato válido para todas las áreas STEAM. La evidencia y los resultados estructurados deben poder consumirse por TELLUS Learning sin obligar a que todos los aprendizajes se reduzcan a un PDF. Los avances parciales alimentarán el seguimiento y el dashboard estadístico/evaluativo del SGA; la exportación Excel quedará disponible para docentes, investigadores y administradores autorizados, no como una tarea del estudiante.

### 10.4 Biblioteca Viva

Permanece sin cambios. Una producción estudiantil podrá proponerse para publicación allí cuando sea pertinente y haya pasado por la validación correspondiente. No se publican automáticamente informes, resultados individuales ni datos del estudiante.

## 11. Preservación visual: requisito no negociable

La transformación debe conservar el diseño visual existente del módulo Laboratorios.

Se deben proteger expresamente:

- Fondos y banners creados.
- Imágenes y recursos gráficos.
- Paleta de colores.
- Transparencias y efectos visuales.
- Tarjetas, composición y distribución.
- Animaciones y transiciones.
- Identidad gráfica y estilo general.

Se permite cambiar el nombre visible, textos y funcionalidades necesarias, pero no sustituir ni rediseñar elementos visuales sin autorización previa del propietario del proyecto.

Antes de realizar cambios se debe identificar y documentar qué archivos, estilos y activos producen la apariencia actual. Cualquier cambio visual debe presentarse para aprobación.

## 12. Criterios de aceptación de la transformación

La primera versión se considerará aceptable cuando:

1. El módulo se identifique como Experiencias de Aprendizaje.
2. Mantenga la apariencia visual actual.
3. Permita aportes de estudiantes y docentes.
4. Permita cargar una experiencia HTML empaquetada.
5. Permita completar la ficha pedagógica y curricular.
6. Permita clasificar en una o varias áreas STEAM.
7. Tenga revisión y aprobación exclusiva del administrador.
8. Permita devolver con observaciones y recibir versiones corregidas.
9. Conserve historial de versiones y decisiones.
10. Muestre en el catálogo únicamente las experiencias autorizadas para publicación.
11. Mantenga responsabilidades diferenciadas y una integración de datos definida entre Experiencias de Aprendizaje y TELLUS Learning (SGA), sin duplicar funciones ni acoplar sus modelos internos.
12. Considere accesibilidad, DUA y ajustes PIAR con privacidad adecuada.
13. Mantenga el avance individual por UID autenticado, experiencia, versión e intento; permita reanudarlo en dispositivos compartidos sin contaminación cruzada entre cuentas, y sincronice con Firestore con cola local segura para desconexiones.
14. Respete los prerrequisitos de misiones para desbloquear laboratorios y refleje el avance real en la barra de progreso.
15. Genere un PDF final con el proceso completo, resultados comparables antes-después, radar de componentes ICFES definidos y retroalimentación diferenciada.
16. Entregue a TELLUS Learning los avances parciales, resultados estructurados y evidencia final, con trazabilidad del estudiante, experiencia, versión e intento.
17. Mantenga los metadatos y herramientas de análisis fuera de la interfaz del estudiante y disponibles en el dashboard restringido del SGA.
18. Permita exportar los datos a Excel desde el entorno de gestión autorizado, sin exigir al estudiante descargarlo ni procesarlo.

### Criterios adicionales de seguridad y aislamiento

19. El botón «Estudiante nuevo» guarda y sincroniza el expediente actual, cierra la sesión autenticada y permite ingresar con otra cuenta sin borrar los datos anteriores.
20. Ningún estudiante puede consultar, modificar ni descargar expedientes o intentos de otra cuenta, incluso manipulando identificadores desde el navegador.
21. Los cambios offline quedan separados por UID e intento y nunca se atribuyen a otra cuenta.
22. Las reglas de Firestore y Storage se prueban con Firebase Emulator; no se considera suficiente ocultar información desde la interfaz.
23. Los PDF y demás evidencias se generan desde el expediente autenticado y el intento correspondiente, con trazabilidad de estudiante, experiencia, versión e intento.

## 13. Plan de trabajo

1. Auditar los archivos actuales de Laboratorios, sus rutas, componentes, estilos y activos visuales.
2. Auditar los modelos, servicios, reglas de Firestore y almacenamiento existentes para reutilizar lo que corresponda.
3. Definir el contrato de integración con TELLUS Learning (SGA): contexto de lanzamiento, identificación de intentos, resultados, evidencias, seguridad y sincronización.
4. Definir el modelo de datos propio de Experiencias de Aprendizaje y el flujo de carga, revisión, versionado y publicación.
5. Implementar en una rama independiente, sin modificar `main`.
6. Probar localmente y verificar expresamente que el diseño visual se conserva.
7. Presentar los cambios mediante Pull Request para revisión antes de integrar.

---

**Regla de trabajo:** no modificar Biblioteca Viva, no rediseñar los fondos ni la interfaz de Laboratorios, y no duplicar las funciones de TELLUS Learning. Primero auditar y documentar; después implementar de forma incremental y revisable.
