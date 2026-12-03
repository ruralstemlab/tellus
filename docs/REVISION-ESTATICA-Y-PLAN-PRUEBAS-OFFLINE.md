# Revisión estática y plan de pruebas — Experiencias Offline-First

**Rama:** `feature/experiencias-aprendizaje`  
**Fase:** 2 — persistencia local y sincronización  
**Estado:** revisión estática parcial; pruebas automatizadas preparadas, todavía no ejecutadas  
**Despliegue:** ninguno

## 1. Ajustes detectados durante la revisión

### Corregido: ID estable al perderse la respuesta de Firestore

Una transacción de creación puede haberse confirmado en Firestore aunque el cliente pierda la respuesta por un corte de red. Si la cola generaba otro ID, el reintento podía crear un segundo expediente.

Ahora `create()` reserva el ID antes de enviar la transacción y, si detecta un error de conectividad, encola exactamente ese mismo ID. La creación remota es idempotente para ese identificador.

### Corregido: reintento de apertura de IndexedDB

Si la apertura fallaba o quedaba bloqueada, se conservaba una promesa rechazada y las siguientes operaciones no podían reintentar. Ahora se limpia esa promesa al fallar para permitir un nuevo intento.

### Añadido: migración y pruebas de aislamiento

Se añadieron pruebas unitarias de cola y caché para comprobar partición por UID, orden, estados, conservación del ID reservado, migración heredada y serialización de Timestamp.

## 2. Hallazgos que siguen abiertos

1. **Integridad y concurrencia de la cola:** dos pestañas de la misma cuenta podrían intentar sincronizar la misma cola simultáneamente. Antes de producción se necesita un mecanismo de exclusión/lease por UID y recuperación de lease vencido.
2. **Cuota de almacenamiento:** falta una política de manejo explícito de `QuotaExceededError`, espacio disponible y aviso al estudiante. No se debe borrar automáticamente evidencia pendiente.
3. **Archivos offline:** la cola actual contempla operaciones de expediente; todavía no implementa una cola de blobs/evidencias para Firebase Storage.
4. **Conflictos de edición:** no existe todavía política de resolución de cambios simultáneos entre dispositivos. Se debe definir control de versión/actualización antes de habilitar edición concurrente.
5. **Retención:** los registros `synced` permanecen en IndexedDB. Falta una política de limpieza acotada y segura.
6. **Datos locales:** IndexedDB no cifra automáticamente los expedientes. No almacenar secretos ni datos sensibles innecesarios; cerrar sesión no convierte el almacenamiento local en un espacio privado frente a otros usuarios del mismo perfil del navegador.
7. **Identidad preautenticada:** no permite autenticar una cuenta nueva sin conexión. En equipos compartidos, el cambio de estudiante requiere autenticación válida y restauración de la sesión de ese estudiante.

## 3. Pruebas automatizadas añadidas

- `student-experience-attempt-queue.service.spec.ts`
  - separación por UID;
  - creación de operación y estado pendiente;
  - reutilización de ID de intento reservado;
  - orden creación/actualización;
  - rechazo de consulta sin UID;
  - migración de cola anterior;
  - preservación de datos heredados inválidos;
  - transición error → pending → synced.
- `student-experience-attempt-cache.service.spec.ts`
  - aislamiento entre dos UID;
  - serialización y restauración de Timestamp;
  - filtro por estudiante y experiencia;
  - migración de caché localStorage sin eliminar origen;
  - rechazo de claves de identidad vacías.

Las pruebas usan una implementación de IndexedDB en memoria para probar las reglas de negocio de caché/cola. **No sustituyen** una prueba de integración del navegador con IndexedDB real.

## 4. Matriz de pruebas pendiente de ejecución

| Escenario | Tipo | Criterio de aceptación |
|---|---|---|
| UID A guarda y UID B consulta | Unitario/integración | B no recibe el expediente de A |
| Crear offline y recargar pestaña | Navegador | Expediente y cola sobreviven a la recarga |
| Crear online y perder respuesta | Integración Firebase Emulator | El reintento no duplica el intento |
| Actualizaciones offline y reconexión | Integración | Se aplican en orden después de crear |
| Dos pestañas sincronizando | Integración | No duplican ni pisan operaciones |
| Cambiar de cuenta con cola pendiente | Integración | La cola de A nunca se procesa con la sesión B |
| Cuota IndexedDB agotada | Navegador | Error visible; no se borra la cola |
| Firestore deniega permisos | Emulator | Error se conserva como error, no se trata como desconexión |
| Storage sin conexión | Navegador/Emulator | Blob pendiente se conserva hasta sincronización |
| Reabrir sesión autenticada | Navegador | Se recupera la cola de ese UID y no otra |

## 5. Ejecución

El repositorio usa Angular CLI con builder `@angular/build:unit-test`, Vitest y jsdom. Los scripts declarados son:

- `npm test`
- `npm run build`

La ejecución requiere checkout de la rama, instalación de dependencias y entorno Node compatible con Angular 22. No se ha ejecutado compilación ni test runner desde el conector de GitHub; por tanto, no se declara que las pruebas pasen.

## 6. Criterio de salida de fase 2

La fase 2 no se cierra hasta que:

- las pruebas unitarias se ejecuten y pasen;
- la compilación Angular pase;
- se pruebe IndexedDB real en navegador;
- se valide la recuperación después de recarga;
- se prueben dos cuentas en el mismo navegador;
- se verifique que ninguna cola se procesa bajo otro UID;
- se resuelva el bloqueo de sincronización entre pestañas;
- se apruebe e implemente posteriormente la capa de reglas Firestore/Storage.

**No modificar reglas ni desplegar hasta completar esta validación y recibir aprobación expresa.**
