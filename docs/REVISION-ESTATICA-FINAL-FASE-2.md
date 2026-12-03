# Revisión estática final — Experiencias de Aprendizaje (fase 2)

**Rama:** `feature/experiencias-aprendizaje`  
**Alcance:** servicios IndexedDB, caché de expedientes, cola offline y servicio de intentos.  
**Estado:** revisión estática y correcciones de código; no equivale a pruebas ejecutadas ni a validación en navegador.

## Hallazgos y tratamiento

### 1. Idempotencia e identificadores
- La creación reserva un `attemptId` antes de la transacción remota y conserva ese mismo identificador si una falla de conectividad obliga a encolar la operación.
- La transacción de Firestore comprueba si el documento ya existe antes de incrementar el contador, evitando crear otro intento ante un reintento con el mismo ID.
- La asignación de `attemptNumber` permanece del lado servidor/transacción.
- **Pendiente:** validar con una interrupción real de red después del commit remoto y antes de recibir la respuesta. Revisar también el comportamiento con dos pestañas sincronizando simultáneamente; todavía no existe exclusión mutua entre pestañas.

### 2. Migración localStorage → IndexedDB
- La migración de la caché copia los expedientes y conserva el origen localStorage.
- La migración de la cola valida que cada operación pertenezca al UID solicitado, copia las operaciones y solo elimina la clave antigua después de completar todas las escrituras.
- Si una migración parcial falla, el origen permanece y las escrituras por `operationId` permiten reintentar.
- **Pendiente:** probar migración con datos reales de versiones anteriores, cuota limitada y cierre inesperado de pestaña durante la copia.

### 3. Recuperación de expedientes provisionales
- El intento provisional utiliza el mismo `attemptId` que la operación de creación en cola.
- Si la copia a caché falla, el servicio puede reconstruir el borrador desde la operación durable de creación.
- Una lectura remota que confirma que el documento no existe no debe revivir un expediente local ya sincronizado; la recuperación local se limita a creaciones aún no sincronizadas.
- **Pendiente:** validar recuperación tras recarga, cierre del navegador y cambio de cuenta autenticada.

### 4. Listado local/remoto y duplicados
- El listado deduplica por `attemptId`.
- La información remota prevalece sobre la caché cuando no hay operaciones pendientes para ese intento.
- La caché local puede prevalecer cuando representa cambios todavía pendientes de sincronización.
- **Pendiente:** probar secuencias de actualización desde dos dispositivos y definir resolución de conflictos entre ediciones concurrentes.

### 5. Separación por identidad
- Las lecturas locales se consultan por UID y se filtran además por experiencia.
- La clave de caché combina UID, experiencia e intento.
- La cola se particiona por UID; el servicio comprueba la cuenta autenticada antes de aplicar cada operación.
- **Pendiente:** prueba de aislamiento con dos cuentas reales en un mismo dispositivo, incluida la alternancia de sesiones y la conservación de la cola anterior.

### 6. Errores de red, cuota e IndexedDB
- Los errores de conectividad reconocidos permiten encolar creación/actualización; la sincronización procesa operaciones en orden y se detiene ante la primera operación fallida.
- La apertura fallida o bloqueada de IndexedDB libera la promesa almacenada para permitir un nuevo intento.
- Las transacciones de escritura esperan el evento de finalización.
- Si se agota la cuota, IndexedDB rechaza la escritura. No se declara guardado lo que no llegó a persistirse: la interfaz debe informar el error y solicitar liberar espacio o reconectar. Si la operación ya entró en la cola pero falló la copia de caché, el borrador de creación se reconstruye desde la cola.
- **Pendiente:** probar cuota agotada, base bloqueada por otra pestaña, modo privado/restricciones del navegador y recuperación tras liberar espacio.

## Workflow de integración continua

Se incorpora `.github/workflows/experiencias-aprendizaje-ci.yml` para Pull Requests. El job ejecuta, en orden:

1. `npm ci`
2. `npm test`
3. `npm run build`

Usa Node.js 22, caché npm y cancela ejecuciones anteriores del mismo Pull Request cuando llegan nuevos commits. El workflow no despliega, no modifica Firebase y no escribe en `main`.

**Importante:** la creación del workflow no confirma que haya corrido. El resultado solo podrá declararse cuando GitHub Actions muestre una ejecución completada.

## Validación manual pendiente

La fase 2 permanece abierta hasta validar en navegador:

- Dos cuentas reales y aislamiento de expedientes en un dispositivo compartido.
- Pérdida y recuperación de conexión durante creación, actualización y sincronización.
- Sincronización de evidencias (archivos/blobs) con Firebase Storage; actualmente esta cola de metadatos no equivale a una cola de archivos binarios.
- Generación de PDF individual, comprobando que solo incluya el intento del estudiante autenticado y que indique correctamente el estado offline/pendiente.
- Ejecución en navegador de IndexedDB real, cuota agotada, apertura bloqueada y recuperación tras reiniciar.
- Sincronización multi-pestaña y conflictos entre dispositivos.

## Límites de esta revisión

No se ejecutaron `npm ci`, `npm test` ni `npm run build` desde un checkout local. No se verificó una ejecución de GitHub Actions. Tampoco se modificaron reglas de Firebase, la rama `main` ni configuraciones de despliegue.

**Decisión de fase:** continuar en fase 2. No iniciar fase 3 hasta cerrar los resultados automatizados y la validación manual indicada.
