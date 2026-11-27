# Páginas de servicios y gestión de contenidos

## Recorrido público

El sitio cuenta con dos directorios: `/servicios/` y `/especialidades/`. Desde ellos se puede buscar, abrir una página detallada, compartir su dirección, recargarla o regresar con el botón del navegador.

La carga inicial incluye 12 páginas de servicios y 8 de especialidades. Cada página presenta información de atención, fotografía del policlínico, opciones de consulta, preguntas frecuentes y un formulario que recibe el servicio seleccionado. Salud ocupacional utiliza la modalidad empresarial y solicita la razón social.

El laboratorio incorpora 101 entradas distribuidas en 11 áreas, con búsqueda por nombre y filtro por categoría. El catálogo se consolidó desde los textos archivados del sitio anterior. Se normalizaron tildes y errores ortográficos evidentes; las menciones ambiguas «Proteina Na. K. Ica» y «Liquidos» se conservan en el archivo de extracción para aclararlas con el laboratorio antes de incorporarlas. No se incluyen indicaciones médicas generales ni preparaciones en ayunas sin confirmar.

Los perfiles relacionados con servicios se muestran únicamente cuando existe una asociación en administración. La presentación de un profesional no confirma su disponibilidad para una fecha concreta.

## Administración

En `/admin/`, el personal con permisos puede:

- Modificar presentación, titular, fotografía, descripción accesible y resumen para buscadores de cada página.
- Editar las opciones de atención, un elemento por línea.
- Añadir y ordenar preguntas frecuentes en la misma pantalla del servicio.
- Gestionar el catálogo de análisis por nombre y área.
- Editar los perfiles médicos, su publicación y sus asociaciones con servicios.
- Asignar responsables a solicitudes y actualizar estado y notas de seguimiento.

Las fotografías se eligen entre los recursos ya incorporados al proyecto; esta entrega no incluye subida de nuevos archivos. El historial de cambios del administrador de Django registra las modificaciones realizadas por sus usuarios.

Desmarcar «Publicado» oculta un servicio de la API de catálogo. Desmarcar «Página detallada publicada» impide acceder a su página y detalle público. Para retirar contenido se debe utilizar el estado de publicación. El iniciador completa el contenido inicial y conserva las ediciones, las preguntas eliminadas y las entradas del catálogo modificadas.

## Recepción

`/gestion/` incorpora filtros por contacto o empresa, servicio, estado y solicitudes asignadas al usuario. Los resultados se paginan de 20 en 20. La tabla conserva el desplazamiento horizontal dentro de su contenedor en pantallas pequeñas. La página requiere autenticación y permiso para visualizar solicitudes.

## Inicio y comprobación

Ejecutar `INICIAR-SAN-VICENTE.cmd` desde la carpeta del proyecto en VS Code. El iniciador aplica las migraciones y prepara los contenidos. Dirección local: http://127.0.0.1:8002/.

Se verifican las rutas directas, la exclusión de borradores, las asociaciones de profesionales, la conservación de ediciones, los filtros y permisos de recepción, la validación de formularios y la paginación. La revisión del navegador incluye ambos temas, navegación móvil, búsqueda de análisis y selección del servicio en el formulario.

## Pendiente para publicación

Revisión del catálogo por el laboratorio, confirmación de disponibilidad y alcance de servicios, fotografías originales del equipo, textos legales institucionales, entrega de correo, optimización de imágenes y configuración de alojamiento, dominio, HTTPS y copias de seguridad. El sitio mantiene `noindex,nofollow` durante la revisión local. No se migraron datos clínicos ni credenciales de los portales existentes.
