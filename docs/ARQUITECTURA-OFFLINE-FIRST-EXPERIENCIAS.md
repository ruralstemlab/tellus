# Arquitectura Offline-First — Experiencias de Aprendizaje TELLUS

**Estado:** decisión arquitectónica aprobada para implementación incremental  
**Rama:** `feature/experiencias-aprendizaje`  
**Alcance:** módulo nuevo de Experiencias de Aprendizaje. No modifica `main`, Biblioteca Viva ni el estado legado de TELLUS Learning.

## 1. Decisiones aprobadas

- Identidad: `preauthenticated`. El estudiante debe haber iniciado sesión y Firebase debe haber restaurado su identidad antes de iniciar el trabajo offline.
- Persistencia local: IndexedDB.
- Persistencia remota: Firestore para expedientes y Firebase Storage para archivos/evidencias, una vez configuradas y probadas sus reglas.
- Sincronización: automática al recuperar conectividad, secuencial, reintentable e idempotente.
- Aislamiento: cada registro local queda asociado al UID autenticado, experiencia e intento. El UID nunca se toma de un nombre escrito por el estudiante.
- Los paquetes HTML deben descargarse previamente para poder ejecutarse offline; los paquetes que dependan de APIs o recursos externos no quedan garantizados sin conexión.

## 2. Flujo funcional

1. Con conexión, el estudiante inicia sesión y Firebase restaura su cuenta.
2. La aplicación descarga/valida la versión del paquete y abre un intento identificado.
3. Cada avance se persiste en IndexedDB, sin esperar respuesta de Firestore.
4. La cola local conserva operaciones pendientes y su estado.
5. Al recuperar conexión, la cola sincroniza primero la creación del intento y después sus actualizaciones, respetando el orden.
6. Firestore confirma el expediente; Storage recibe los archivos pendientes.
7. Los informes se generan desde el expediente individual, distinguiendo datos locales pendientes y datos confirmados en la nube.

## 3. Esquema local

Base IndexedDB: `tellus-experiencias-offline`.

- `attempts`: expediente local, clave compuesta lógica UID + experienceId + attemptId.
- `queue`: operaciones de creación/actualización, con operationId, UID, attemptId, fecha y estado.
- Índices por UID para recuperar solo datos de la cuenta activa.

Los registros locales son datos de trabajo, no una frontera de seguridad. El cliente puede ser manipulado; las reglas de Firebase deben validar propietario y campos permitidos.

## 4. Identidad preautenticada: limitación operativa

El modo aprobado permite continuar offline con la identidad que ya estaba autenticada y restaurada en ese dispositivo. **No equivale a autenticar una cuenta nueva sin internet.** En un equipo compartido, si se pierde conexión, el cambio a otra cuenta que no tenga una sesión previamente restaurable no debe simularse mediante un nombre o UID escrito manualmente. El sistema debe bloquear el cambio de identidad hasta poder autenticar correctamente, o el proyecto deberá aprobar posteriormente un mecanismo adicional de desbloqueo offline con credenciales locales protegidas.

Nunca se deben entregar datos de una cuenta a otra para facilitar el cambio de estudiante.

## 5. Estados de sincronización

- `local_only`: expediente creado localmente; aún no existe confirmación remota.
- `pending`: hay operaciones en cola.
- `synced`: operaciones aceptadas por Firebase.
- `error`: operación fallida; conserva los datos y el mensaje para diagnóstico/reintento.

Un fallo de permisos no debe ocultarse como si fuera un fallo de conectividad.

## 6. Reglas de consistencia

- IDs estables para intentos y operaciones.
- Crear el intento una sola vez aunque se repita una petición después de perder la respuesta.
- Aplicar actualizaciones en orden después de la creación.
- No borrar operaciones pendientes al cerrar sesión ni cambiar de cuenta.
- No generar un PDF definitivo como si estuviera sincronizado si contiene información que solo existe localmente; debe indicarse su estado.
- Mantener versión del paquete y versión del esquema en cada expediente.

## 7. Alcance implementado en esta iteración

- Servicio base IndexedDB con almacenes `attempts` y `queue`.
- Caché de expedientes migrada a IndexedDB, con clave aislada por UID/experiencia/intento.
- Cola de operaciones migrada a IndexedDB.
- Migración no destructiva desde las claves antiguas de localStorage: el origen se conserva si la copia falla.
- Creación local de borrador y listado combinado de intentos locales/remotos.
- La ruta de creación/actualización detecta ausencia de conectividad y utiliza persistencia local.

## 8. Pendientes antes de declarar la fase 2 cerrada

1. Compilar y ejecutar pruebas unitarias/integración.
2. Revisar consistencia transaccional de IndexedDB y manejo de cuota/almacenamiento denegado.
3. Completar política de sincronización de archivos con Firebase Storage.
4. Implementar reglas Firestore para `experienceAttempts` y contadores; probarlas con Firebase Emulator.
5. Definir y probar cambio seguro de cuenta cuando hay cola pendiente.
6. Implementar recuperación de cola al iniciar la aplicación, una vez restaurada la sesión Firebase.
7. Probar dos cuentas, dos experiencias, pérdida de red, recarga, cierre de pestaña y reconexión.
8. Incorporar política de limpieza/retención de operaciones sincronizadas.

**No se ha desplegado nada a Firebase ni a producción.**
