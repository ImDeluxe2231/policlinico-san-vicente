# Revisión de contenido y páginas

Fecha: 15 de octubre de 2026. Entrega para revisión local del Policlínico San Vicente.

Se revisaron las 21 páginas del catálogo, incluidas las ocho especialidades. Cada una tiene un resumen propio, información de coordinación y preguntas frecuentes ajustadas al servicio. Los contenidos complementarios se agrupan en desplegables y los servicios relacionados se ordenan por su relación con la atención consultada.

En Nosotros se retiraron de la presentación actual las cifras de gestión sin respaldo y las afirmaciones contradictorias de antigüedad. En Contacto se pide confirmar el horario del servicio antes de acudir. Los accesos alternativos a resultados están agrupados y los perfiles médicos aclaran que sus datos proceden de la información institucional publicada. La navegación fija se conserva.

## Matriz de revisión

[MATRIZ-REVISION.csv](MATRIZ-REVISION.csv) contiene 43 registros: páginas de servicios, secciones institucionales, profesionales, documentos y asuntos comunes. Puede abrirse en Excel. Incluye el cambio realizado, su fuente, la confirmación pendiente y la prioridad. [RESUMEN-REVISION.json](RESUMEN-REVISION.json) registra las cantidades del inventario.

## Confirmaciones que debe proporcionar el policlínico

- Horarios vigentes por servicio y fecha de inicio de actividades: las publicaciones originales contienen diferencias.
- Disponibilidad actual de pruebas COVID, vacunas, modalidades de ecografía, atención a domicilio y procedimientos específicos.
- Cobertura, preparación, plazos y precios: no se han inventado condiciones para completar el diseño.
- Vinculación actual, disponibilidad, registros profesionales y autorización de uso de fotografías del equipo.
- Vigencia de los cinco documentos conservados y documentos que deban reemplazarlos.
- Correspondencia entre cada portal de resultados y el público que puede utilizarlo. No se probaron credenciales ni se accedió a información de pacientes.

## Conservación y actualizaciones

Los textos y archivos históricos permanecen conservados. La revisión editorial se aplica al catálogo actual mediante un comando que reconoce los valores iniciales. Si el equipo ha personalizado un campo o sus preguntas frecuentes, los conserva. El iniciador local ejecuta esta actualización después de preparar el contenido.

Desde la carpeta `backend`, puede revisarse sin escribir:

```powershell
.\.venv\Scripts\python.exe manage.py refine_public_content
```

Para aplicar los cambios reconocidos:

```powershell
.\.venv\Scripts\python.exe manage.py refine_public_content --apply
```

Cuando existen cambios se guarda una copia de los valores públicos anteriores en `.editorial-backups`, excluida de Git. No contiene contraseñas ni solicitudes de pacientes.

## Fuentes y límites

La extracción local de ambos sitios sigue siendo la base documental. En esta revisión se pudo consultar [Salud Ocupacional PSV](https://saludocupacionalpsv.com/); el sitio principal no respondió a la consulta. Por ello, no se afirma que todas las publicaciones actuales de ambos sitios hayan sido comprobadas nuevamente. Una publicación no acredita por sí misma la vigencia de un permiso, un registro profesional o un servicio.

Las definiciones generales de exámenes se contrastaron con MedlinePlus: [electrocardiograma](https://medlineplus.gov/spanish/pruebas-de-laboratorio/electrocardiograma/), [función pulmonar](https://medlineplus.gov/spanish/pruebas-de-laboratorio/pruebas-de-funcion-pulmonar/) y [audición en adultos](https://medlineplus.gov/spanish/pruebas-de-laboratorio/pruebas-de-audicion-para-adultos/). Estas referencias no sustituyen las indicaciones del profesional ni confirman la oferta del policlínico.

La compilación del frontend y las 51 pruebas automatizadas de Django pasaron. Las pruebas verifican comportamiento técnico, conservación del archivo y protección de contenidos personalizados; no certifican exactitud clínica ni autorización para publicar. El sitio continúa en revisión local.

La revisión en navegador también pasó: 21 páginas de detalle y 12 principales, en anchos de 390, 768 y 1365 píxeles y ambos temas. Se comprobaron imágenes, ausencia de desbordamiento horizontal, apertura del formulario, movimiento automático y pausa al pasar el cursor, además de conservar la navegación. La comprobación posterior del comando editorial informó cero cambios pendientes.
