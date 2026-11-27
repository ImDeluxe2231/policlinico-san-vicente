# Renovación visual del sitio corporativo

## Recorrido principal

El inicio presenta la atención del policlínico, ocho accesos a servicios, las ocho especialidades, el laboratorio, la atención a empresas, las referencias de clientes, los accesos institucionales, los pasos de coordinación y el contacto. La galería completa, el equipo y los documentos se consultan desde sus páginas, evitando reproducirlos íntegramente en la portada.

## Páginas internas

Los directorios conservan sus 13 servicios y ocho especialidades. Cada una de las 21 páginas de atención utiliza una fotografía asignada, información completa, navegación por contenido, opciones de atención, coordinación y preguntas cuando están disponibles. Se mantienen el catálogo del laboratorio, los profesionales vinculados y la información importada.

Nosotros, Equipo médico, Galería, Documentos, Contacto, Resultados, Publicaciones, Recursos y Archivo comparten una cabecera visual y navegación institucional. Los accesos de pacientes, médicos y empresas que conducían al mismo inicio de sesión se reúnen en un solo enlace; los otros portales publicados siguen disponibles.

## Identidad visual e imágenes

Azul y turquesa forman la base. Coral, violeta y ámbar distinguen categorías y llamadas visuales. La tipografía, los bordes, las tarjetas y los formularios utilizan reglas comunes en `frontend/src/renewal.css`.

Se incorporaron 25 versiones WebP de recursos recuperados de los sitios originales, con un peso total aproximado de 736 KiB. Su procedencia está registrada en `FUENTES-REDISENO.json`. El archivo incluye fotografías del establecimiento y recursos ilustrativos que ya figuraban en sus publicaciones: no todos representan instalaciones o personal propio. Se mantienen también las imágenes ilustrativas de apoyo existentes.

## Movimiento y accesibilidad

La presentación cambia automáticamente cada seis segundos y se detiene al pasar el cursor o enfocar sus controles. El carrusel de clientes conserva su desplazamiento automático y pausa por cursor o foco. El laboratorio conserva el cambio de fotografías cada seis segundos y su fila automática de áreas. Las tarjetas, imágenes y botones añaden transiciones; los encabezados internos tienen un acercamiento suave. La preferencia de movimiento reducido desactiva los efectos decorativos.

Los formularios conservan sus validaciones, consentimiento y confirmación mediante código. Los paneles visuales varían entre citas, empresas y consultas. Los resultados continúan enlazados a los sistemas externos existentes.

## Revisión local

Compilación: `npm.cmd --prefix frontend run build`.

Revisión de páginas, imágenes, temas, tamaños y carruseles: `node tools/review-renewal.cjs`.

Revisión de envíos y gestión en una copia aislada de la base: `node tools/review-workflows.cjs`.

Las capturas se guardan en `revision/renovacion-*.png`. Los guiones de revisión visual anteriores corresponden a diseños previos y pueden contener selectores que ya no forman parte de la portada actual.

## Portada basada en la referencia visual

La primera pantalla incorpora nombre institucional destacado, fotografía con marco curvo turquesa, accesos a Quiénes somos, Misión y Visión y cuatro beneficios. La navegación fija original se mantiene con Servicios, Especialidades, Empresas, Nosotros, Contacto, Solicitar cita y Mis resultados; no se muestra franja adicional. La fotografía procede del archivo disponible del policlínico. No se incorporaron el teléfono de ejemplo ni horarios contradictorios de las publicaciones. Comprobación específica: `node tools/review-reference-home.cjs`, en 390, 768, 1365 y 1672 píxeles, en ambos temas.

## Nosotros: Quiénes somos

La cabecera institucional anterior de esta página fue reemplazada por un título centrado y una composición de dos columnas. A la izquierda, cuatro fotografías con cambio automático cada seis segundos, flechas, indicadores y tres tarjetas de acceso. A la derecha, pestañas accesibles de Quiénes somos, Misión, Visión y Transparencia. Se conservan la presentación completa, la historia, la gestión digital y las referencias de trayectoria, además del acceso a clientes y documentos. La ficha del director se obtiene del catálogo de profesionales. Los enlaces `#mision` y `#vision` seleccionan su pestaña; las flechas del teclado, Inicio y Fin permiten recorrerlas. Revisión: `node tools/review-about-reference.cjs`.

### Ajuste a la composición de la referencia

La sección Nosotros utiliza un ancho de hasta 1604 px, título centrado, foto en proporción 838:460, tres tarjetas compactas y un panel de pestañas con tipografía ampliada. Se mantiene la navegación fija original. La recepción principal es una ilustración generada desde la referencia entregada y lleva la etiqueta «Imagen referencial»; no documenta instalaciones reales. Las fotos reales se conservan en el carrusel y la galería.

Las pestañas Visión y Transparencia también utilizan ilustraciones generadas a partir de sus respectivas referencias. Las tres imágenes conceptuales llevan la etiqueta «Imagen referencial». La fotografía del equipo sigue siendo la recuperada de la publicación del policlínico. Revisión final de proporciones y capturas: `node tools/review-about-final.cjs`.

## Identidad común e inicio organizado

El sistema actual se describe en `diseno/GUIA-DE-DISENO.md`, con muestra visual en `diseno/guia-visual.html` e inventario de 42 asignaciones en `diseno/INVENTARIO-VISUAL.csv`. Azul índigo y dorado del logo identifican la marca; el turquesa se reserva como acento. El inicio sigue ocho bloques: presentación, servicios, especialidades, empresas, nosotros, equipo, clientes y contacto. El laboratorio completo y los pasos de coordinación permanecen en sus páginas internas. La navegación fija conserva su estructura y funciones.

## Correcciones visuales del 16 de octubre de 2026

Se limitaron las reglas del menú a la cabecera: antes afectaban a las navegaciones internas en móvil y podían superponerlas sobre Contacto. La estructura y los controles de la navegación fija se mantienen.

La capa `frontend/src/visual-corrections.css` corrige la lectura de párrafos y controles, elimina la justificación de Nosotros, mejora las pestañas en tableta y presenta servicios, especialidades y profesionales en una columna en teléfonos estrechos. Las especialidades utilizan capas explícitas para que sus fotografías se vean detrás del contenido. Los campos del formulario tienen texto de 16 px y estados de error diferenciados para ambos temas. No se han cambiado datos institucionales ni procesos del backend en esta ronda.

Las capturas de componentes se generan con `node tools/review-visual-corrections.cjs` en `revision/visual-*.png`. La revisión técnica comprueba imágenes, dimensiones y comportamiento; la valoración estética continúa abierta a la revisión del equipo.

Validación de esta ronda: compilación TypeScript/Vite aprobada; recorrido de 33 páginas en 390, 768 y 1365 px en ambos temas aprobado; comprobación de las cuatro pestañas de Nosotros aprobada; comprobaciones específicas de una columna móvil, capas de fotografía, posición de la navegación interna y campos de 16 px aprobadas. Se revisaron visualmente las capturas de especialidades, profesionales, Nosotros, Contacto, laboratorio y formularios. No se detectaron errores de ejecución ni desbordamientos horizontales en el recorrido automatizado.

## Uso y accesibilidad de controles

El menú móvil se cierra con Escape, al pulsar fuera de la cabecera y al pasar a escritorio. Escape devuelve el foco al botón del menú. Al cerrar un diálogo abierto desde el menú desplegable, el foco vuelve a un control visible. El enlace para saltar al contenido puede enfocar el área principal.

Los errores devueltos por el servidor se asocian a sus campos mediante `aria-describedby`, incluidos mensaje y consentimiento. Después de un envío rechazado, el primer campo con error recibe el foco; la confirmación de un envío puede enfocar su título. Estos cambios no modifican los textos, imágenes ni la composición de la cabecera.

Pruebas: `node tools/review-accessibility.cjs` comprueba cierre del menú, retorno del foco, salto al contenido y errores controlados sin escribir solicitudes. `node tools/review-workflows.cjs` comprueba empresas, domicilio, enlaces antiguos y actualización por recepción en una copia aislada de la base de datos. Ambas comprobaciones pasaron. Se trata de mejoras concretas de accesibilidad; no equivalen a una certificación integral del sitio.

Se comprobaron 21 páginas de atención y 12 páginas principales, en 390, 768 y 1365 px, en ambos temas; también imágenes, formularios, cambio automático de portada y pausa al pasar el cursor. La revisión funcional de empresas y domicilio se ejecutó en una base de datos aislada. Los scripts de esta fase son `tools/review-brand-phase.cjs`, `tools/review-brand-guide.cjs`, `tools/review-about-final.cjs` y `tools/review-workflows.cjs`.
