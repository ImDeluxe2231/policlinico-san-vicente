# Rendimiento y preparación de publicación

Revisión local del 16 de octubre de 2026. No se ha publicado ni modificado ninguno de los dos sitios actuales.

## Imágenes

Se conservaron los originales y se generaron ocho derivados principales en WebP, además de siete variantes de 640 píxeles. La presentación de Nosotros utiliza `srcset` para elegir el tamaño adecuado. Inicio, laboratorio, el logo y la imagen de medicina general utilizan derivados ligeros. Se mantienen las etiquetas de imagen referencial.

| Recurso | Original, bytes | Derivado principal, bytes |
| --- | ---: | ---: |
| Recepción referencial | 1.803.799 | 77.122 |
| Visión referencial | 2.126.230 | 88.000 |
| Documentos referenciales | 1.713.045 | 53.716 |
| Fotografía de presentación | 1.131.887 | 100.668 |
| Atención | 1.173.836 | 82.422 |
| Laboratorio | 720.194 | 62.108 |
| Ecografía | 764.128 | 56.004 |
| Logo | 432.341 | 20.736 |
| **Total de este conjunto** | **9.865.460** | **540.776** |

La reducción del conjunto es del 94,5 %. No representa una reducción medida del tiempo de carga de todo el sitio: algunos recursos son alternativos y no se descargan en todas las páginas. El derivado de ecografía queda disponible para futuros usos; no se reemplazaron indiscriminadamente los recursos del archivo histórico.

Para regenerar los derivados: ejecutar `tools/optimize_images.py` con Python y Pillow. El servidor y el iniciador no necesitan Pillow, porque los archivos ya están incluidos. El inventario técnico se genera en `revision/imagenes-optimizadas.json`.

## Código y movimiento

Las páginas de servicios se cargan mediante un módulo separado cuando se necesitan. El JavaScript principal pasó de 97,55 KB a 92,40 KB comprimidos en la compilación de esta ronda; el módulo de servicios pesa 7,73 KB comprimidos y se solicita al entrar a esas páginas. No se eliminaron funcionalidades para reducir el archivo.

Los temporizadores de fotografías de Inicio, Nosotros y laboratorio se detienen al ocultar la pestaña y se reanudan cuando vuelve a estar visible. Se conservan el cambio automático de seis segundos y la pausa al interactuar que ya correspondía a cada componente.

## Publicación y respaldo

`deploy/nginx.conf.example` prepara compresión de texto, caché de recursos compilados, entrega de imágenes y documentos y proxy HTTPS. Requiere adaptar dominio, rutas, certificados y servidor. La plantilla no se ha validado con un Nginx instalado ni aplicado a infraestructura real.

`DJANGO_TRUST_PROXY` permanece desactivado por defecto. Solo corresponde activarlo detrás de un proxy controlado que sobrescriba las cabeceras de protocolo y que sea el único acceso al backend. La guía completa está en [CONFIGURACION-DE-PUBLICACION.md](CONFIGURACION-DE-PUBLICACION.md).

Se creó un respaldo consistente de SQLite con `tools/backup_local.py` y se comprobó su integridad y restauración en memoria. Las copias permanecen en `backend/local-backups/`, excluidas de Git. No se sobrescribió la base de trabajo. Esto no configura respaldos remotos ni una política de retención para producción.

## Comprobaciones y pendientes

Pasaron la compilación TypeScript/Vite, las 51 pruebas de Django, el chequeo del sistema y la revisión específica de rendimiento: imagen móvil de 640 píxeles, ausencia de las ilustraciones PNG originales en las solicitudes de Nosotros, carga diferida del módulo de servicios y pausa/reanudación del laboratorio al ocultar la pestaña. También pasó el ciclo de cuatro fotografías del laboratorio a los 6.000 ms.

Las pruebas usan un adaptador local: no equivalen a una medición de Lighthouse o Core Web Vitals en una conexión móvil real. Ese ensayo corresponde al entorno de pruebas con HTTPS, compresión y caché activos.

El recorrido general posterior a los cambios también pasó: 21 páginas de atención y 12 principales, en tres anchos (390, 768 y 1365 píxeles) y ambos temas, con comprobaciones de imágenes, formularios, movimiento y ausencia de desbordamiento horizontal. La navegación fija se conserva.

Antes de publicar faltan el dominio/proveedor, certificados, credenciales de correo y base de datos, responsables y política de respaldos. Continúan pendientes las confirmaciones institucionales registradas en [contenido/MATRIZ-REVISION.csv](contenido/MATRIZ-REVISION.csv): horarios, disponibilidad de servicios, profesionales, documentos y textos legales. No se inventaron esos datos.
