# Migración del contenido público recuperado

## Cobertura incorporada

- 20 textos originales completos, consultables en `/archivo/`, con URL de procedencia y huella de integridad.
- 136 archivos gráficos originales, incluyendo fotografías, logos de clientes, variantes adaptables y recursos de interfaz. Todos se conservan con su huella original y se pueden localizar en `/recursos/`.
- 5 PDF recuperados y 2 certificados publicados como imágenes, reunidos en `/documentos/`.
- Páginas propias de Nosotros, equipo médico, galería, documentos, contacto, resultados y publicaciones.
- Misión, visión, historia, información de gestión digital, trayectoria y horarios publicados.
- Registros publicados de los cuatro profesionales y contenido original de ginecología.
- Referencias de clientes de ambos sitios, con desplazamiento horizontal accesible y adaptable a móvil.
- Los cuatro teléfonos, correo, dirección, perfiles sociales y accesos externos publicados.
- Descarte de COVID-19, modalidades adicionales de ecografía, radiografía a domicilio y detalles de salud asistencial que faltaban en la primera síntesis.
- Formulario de contacto general con correo, asunto y mensaje; dirección, distrito, referencia y hora preferida para coordinar atención a domicilio.

## Tratamiento de los originales

Las imágenes principales del policlínico se presentan en la galería; el resto de recursos se clasifica por función en la biblioteca. Las variantes de tamaño y los recursos técnicos no se eliminan ni se presentan como fotografías del establecimiento. Se generan vistas previas ligeras, manteniendo los originales intactos.

La información se reorganiza en páginas actuales y se conserva también el texto íntegro de cada URL recuperada. Esa conservación permite consultar menciones antiguas y diferencias entre las fuentes sin inventar una cifra única. Las fechas de documentos y publicaciones se mantienen: publicar un archivo no convierte su periodo histórico en una autorización vigente.

Las rutas antiguas de servicios, documentos, categorías y plantillas tienen destinos equivalentes mediante redirecciones. Las rutas originales de los recursos recuperados también apuntan a sus archivos locales. Las categorías, autor y archivos de fecha de WordPress se consolidan en Publicaciones; la publicación original de Ginecología conserva su referencia de marzo de 2023.

La página de registro del antiguo plugin mostraba únicamente `[hmgt_patient_registration]`. Su ruta se dirige al contacto del nuevo sitio; no se presenta como un sistema de historias clínicas ni como un registro funcional de pacientes. Los portales clínicos existentes se mantienen externos con sus mecanismos de identificación.

## Integridad y comprobación

Después de iniciar el proyecto se puede ejecutar:

```powershell
cd backend
.\.venv\Scripts\python.exe manage.py audit_migration
```

El comando verifica el texto contra el paquete de extracción y cada archivo contra su SHA256. Genera `AUDITORIA-MIGRACION.json` y actualiza las matrices de páginas y recursos de la carpeta de planificación. No exporta solicitudes ni datos de personas.

El paquete `backend/website/data/full_migration.json` contiene los originales y sus referencias; el iniciador los importa sin reemplazar las ediciones posteriores del administrador. La regeneración del paquete desde el archivo de extracción utiliza `tools/prepare_full_migration.py` y Pillow. No es necesaria para el arranque normal de una copia del proyecto.

## Referencias no recuperadas

El inventario de extracción registra un recurso no recuperado (`saludocupacionalpsv.com/assets/img/logo.png`) y una URL que respondió 404 (`policlinicosanvicente.com/?page_id=2792`). No se fabricó su contenido ni se contaron como migrados. El logo visible utiliza el recurso oficial que sí se recuperó. Las referencias quedan en la auditoría para poder incorporar sus originales si se consiguen.

## Límites de esta entrega

La cobertura corresponde al contenido público recuperado y al inventario archivado. No incluye bases de datos clínicas, pacientes, cuentas de usuarios de los portales externos ni una reproducción del motor de WordPress. Las solicitudes se guardan localmente; todavía no se envían notificaciones de correo. El dominio, alojamiento, correo, documentación legal definitiva y configuración de producción siguen siendo pasos de publicación independientes.
