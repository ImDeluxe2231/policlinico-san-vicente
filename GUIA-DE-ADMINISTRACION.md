# Administración y seguimiento del sitio

Abrir el proyecto con el iniciador local y entrar a `/admin/` con una cuenta autorizada. La clave local no debe incluirse en documentos ni compartirse en GitHub. Cada persona debe utilizar su propia cuenta y los permisos correspondientes.

## Servicios y especialidades

1. Abrir **Servicios** y buscar el nombre o una frase de su descripción.
2. Revisar la categoría y el orden. **Publicado** controla la visibilidad; **Página detallada publicada** habilita su página propia. No cambiar el slug de una URL compartida sin preparar una redirección.
3. Editar titular, resumen y presentación. Separar párrafos con una línea vacía y los temas de consulta con un elemento por línea.
4. En **Imagen seleccionada para la web**, elegir un recurso de la biblioteca local. La selección se aplica a la tarjeta del directorio, la página del servicio y las tarjetas de especialidades de Inicio. Vacío conserva la imagen del diseño. Describir la fotografía en su campo correspondiente.
5. Revisar las preguntas frecuentes y el contenido complementario al final del formulario. Guardar y abrir **Ver en el sitio** para revisar el resultado en ambos temas.

La fotografía de compatibilidad permanece en el bloque plegado de referencias. Las ilustraciones de apoyo no deben presentarse como evidencia de instalaciones o personal real.

## Equipo médico

En **Equipo médico**, actualizar nombre, función, registros y servicios confirmados. La selección de imagen de la biblioteca tiene prioridad sobre la fotografía original y se refleja en los perfiles públicos. Publicar únicamente datos y fotografías aprobados por el policlínico. El sistema no verifica automáticamente la vigencia de una colegiatura ni la vinculación actual.

## Textos institucionales, galería y documentos

En **Páginas institucionales** se editan introducciones y bloques de contenido. Mantener las claves y encabezados estructurales existentes de Nosotros: sus pestañas utilizan esos bloques. Cambiar el contenido, guardar y comprobar la página; no todos los textos de Inicio o canales principales proceden de estos bloques.

En **Biblioteca de imágenes y documentos** se administran títulos, colecciones, publicación y presencia en galería de los recursos existentes. Los archivos originales y su procedencia permanecen protegidos. La selección nueva de fotografías usa archivos ya disponibles: esta entrega no incluye una carga de archivos desde el ordenador. Agregar una fotografía o reemplazar un PDF todavía requiere preparar el archivo local y su procedencia antes de incorporarlo. No se afirma que toda la portada o los contactos fijos sean editables desde el panel.

## Recepción

1. Entrar a `/gestion/` con permiso para ver solicitudes.
2. Buscar por el código PSV entregado al visitante, nombre, teléfono, correo o empresa.
3. Filtrar por estado, servicio, responsable y aviso por correo. **Por asignar** permite localizar registros sin responsable; **Fallido** identifica avisos que necesitan revisión.
4. Abrir **Revisar solicitud**. En el primer bloque, asignar responsable, actualizar estado y escribir una nota de seguimiento. Los datos originales de la solicitud son de solo lectura.
5. Utilizar **Confirmada por recepción** únicamente después de coordinar la atención. El envío del formulario no confirma una cita.
6. Los botones para guardar aparecen arriba y abajo del formulario. Revisar el resultado en recepción después de guardar.

El estado **Entregado al servidor de correo** no garantiza lectura ni entrega final en la bandeja de entrada. Antes de reintentar un aviso fallido, revisar la configuración. La acción de reintento envía un correo real si el proveedor está habilitado; las pruebas automatizadas utilizan correo en memoria.

## Revisión operativa y disponibilidad

Desde `backend`, ejecutar:

```powershell
.\.venv\Scripts\python.exe manage.py review_operations
```

Informa si existe compilación, migraciones pendientes, respaldo local y configuración de dominio/avisos. No imprime credenciales, no envía correo y no confirma que el proveedor acepte los datos configurados.

`/api/salud/` comprueba que responde la aplicación. `/api/listo/` comprueba conexión con base de datos y presencia de la compilación: responde 200 con `ready` o 503 con `unavailable`, sin detalles internos y sin caché. El endpoint no sustituye supervisar errores de JavaScript, recursos faltantes, correo o expiración de certificados. Se puede conectar a un monitor externo cuando exista el entorno de pruebas.

## Verificación antes de publicar

- Revisar con la ingeniera la matriz `contenido/MATRIZ-REVISION.csv` y registrar las confirmaciones de horarios, servicios, profesionales y documentos.
- Aprobar visualmente cada página en ambos temas y probar en dispositivos físicos. Las capturas y pruebas locales no equivalen a aprobación estética institucional.
- Proporcionar dominio, alojamiento, cuentas autorizadas y proveedor de correo. Usar `CONFIGURACION-DE-PUBLICACION.md` para preparar el entorno; hacer allí una prueba autorizada de avisos y recepción.
- Definir responsables, retención de datos, supervisión, respaldos automáticos externos y recuperación. El respaldo SQLite local ya probado no es una política de continuidad del servidor de producción.
- Medir carga en una conexión real con HTTPS, compresión y caché activos. La reducción de bytes comprobada localmente no es una puntuación de Core Web Vitals.

No se ha publicado el sitio, enviado avisos externos ni cambiado el DNS en esta entrega.

Comprobaciones de esta ronda: compilación aprobada, 56 pruebas Django aprobadas, migración de selección de imágenes aplicada y ausencia de migraciones sin generar. En navegador se comprobó la selección de imágenes en tarjetas y detalle con respuestas controladas, y los flujos de empresa/domicilio y actualización por recepción en una copia aislada. Se creó un nuevo respaldo local con el esquema actualizado y restauración en memoria comprobada.
