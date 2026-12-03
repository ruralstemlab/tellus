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
10. TELLUS Learning conserva su función de seguimiento, gestión, evaluación y análisis de evidencias. La integración de evidencias se plantea como una capacidad relacionada, no como requisito para que una experiencia pueda publicarse.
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

### 7.2 Prueba diagnóstica
Instrumento inicial para reconocer conocimientos previos y desempeño de entrada frente a los objetivos definidos.

### 7.3 Contenidos de aprendizaje
Desarrollo conceptual, explicaciones, ejemplos, recursos y contextualización de los saberes que se trabajarán.

### 7.4 Laboratorios virtuales
Espacios interactivos en los que el estudiante pueda modificar variables, experimentar, observar resultados y analizar relaciones. Deben responder a los objetivos de aprendizaje y funcionar dentro de la experiencia HTML.

### 7.5 Misiones y retos
Desafíos motivacionales, actividades progresivas, resolución de problemas y mecanismos de reconocimiento o logro que apoyen el aprendizaje, sin sustituir la intención pedagógica.

### 7.6 Evaluación final
Evaluación de salida relacionada con los mismos objetivos, competencias o dimensiones consideradas en el diagnóstico, de modo que la comparación sea interpretable.

### 7.7 Informe y retroalimentación
La experiencia debe poder producir una síntesis de resultados que contemple:

- Comparación entre diagnóstico y evaluación final.
- Aprendizajes demostrados y avances observados.
- Dificultades o aspectos por fortalecer.
- Retroalimentación y recomendaciones.
- Visualización de resultados, incluido un gráfico de radar cuando las dimensiones evaluadas lo permitan.

El radar debe utilizar dimensiones y resultados reales de la evaluación. No se deben inventar puntuaciones ni presentar como medido aquello que no se evaluó. La comparación describe progreso observado; por sí sola no demuestra causalidad.

## 8. Inclusión, DUA y PIAR

Las experiencias deben considerar el Diseño Universal para el Aprendizaje (DUA) desde su diseño y contemplar los ajustes razonables que correspondan a estudiantes con Plan Individual de Ajustes Razonables (PIAR).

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

## 10. Relación con TELLUS Learning y Biblioteca Viva

### TELLUS Learning
Puede recibir evidencias generadas por la experiencia (por ejemplo, un PDF estructurado) para registrar entregas, analizar resultados y ofrecer seguimiento o retroalimentación. La integración debe aprovechar los modelos y servicios existentes, evitando duplicar experiencias, actividades, entregas, evaluaciones y progreso.

El PDF es una posible evidencia académica, no necesariamente el único formato válido para todas las áreas STEAM.

### Biblioteca Viva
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
11. Mantenga separadas las responsabilidades de Experiencias, TELLUS Learning y Biblioteca Viva.
12. Considere accesibilidad, DUA y ajustes PIAR con privacidad adecuada.

## 13. Plan de trabajo

1. Auditar los archivos actuales de Laboratorios, sus rutas, componentes, estilos y activos visuales.
2. Auditar los modelos, servicios, reglas de Firestore y almacenamiento existentes para reutilizar lo que corresponda.
3. Definir el modelo de datos mínimo y el flujo de carga, revisión, versionado y publicación.
4. Implementar en una rama independiente, sin modificar `main`.
5. Probar localmente y verificar expresamente que el diseño visual se conserva.
6. Presentar los cambios mediante Pull Request para revisión antes de integrar.

---

**Regla de trabajo:** no modificar Biblioteca Viva, no rediseñar los fondos ni la interfaz de Laboratorios, y no duplicar las funciones de TELLUS Learning. Primero auditar y documentar; después implementar de forma incremental y revisable.
