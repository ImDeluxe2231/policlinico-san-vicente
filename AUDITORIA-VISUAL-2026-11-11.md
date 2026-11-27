# Auditoría visual del Policlínico San Vicente

Fecha: 11 de noviembre de 2026.

## Alcance y límites

Se contrastó la versión publicada en Netlify con los archivos compilados locales: coinciden sus recursos principales. Se revisaron automáticamente 53 rutas con 126 vistas iniciales en escritorio y móvil. Se inspeccionaron visualmente las plantillas principales y ejemplos de páginas interiores, con comprobaciones adicionales de tema oscuro, conversación y cookies a 1365, 390 y 320 px. Las capturas iniciales de temas se complementaron con capturas verificadas mediante el selector real, para evitar confundir preferencias compartidas entre pestañas.

Esta revisión no modifica componentes ni estilos del sitio. No es una certificación WCAG ni una validación médica, documental o legal. El mapa de Google y otros portales externos no se evaluaron como aplicaciones propias; las capturas locales bloquean la red externa, por lo que un mapa gris en esas capturas no demuestra una avería pública.

## Evidencias medibles

- No se detectaron errores de JavaScript ni desbordamiento horizontal en la matriz inicial de 53 rutas.
- Inicio: aproximadamente 6062 px de altura en 1365 px de ancho y 12332 px en 390 px de ancho.
- Laboratorio: aproximadamente 7187 px en escritorio y 19041 px en móvil.
- El pie de página mide aproximadamente 422 px en escritorio y 1255 px en móvil.
- El saludo del chatbot usa 11 px; las opciones frecuentes 10,5 px y la nota inferior 8 px en la hoja de estilos actual.
- El panel mide 320 × 480 px en escritorio y en 390 px; a 320 px de pantalla usa 296 × 478 px.
- La tarjeta del directorio de Odontología amplía dental-profilaxis.webp, de 90 × 60 px.
- Contacto conserva «04 líneas oficiales» aunque los canales telefónicos actuales son tres números.
- Odontología presenta «8 tratamientos» y «5 tratamientos integrales» sin explicar su relación.

## Recomendaciones por área

| Prioridad | Área | Observación | Cambio recomendado |
|---|---|---|---|
| Alta | Tipografía | Varias etiquetas útiles usan 9–11 px. | Texto principal 16–18 px; textos auxiliares útiles 13–14 px. Conservar tamaños pequeños solo para metadatos prescindibles. |
| Alta | Chatbot móvil | Cookies y chat abiertos reducen excesivamente la conversación en pantalla de 320 × 568. | Coordinar ambos estados: replegar uno conservando su acceso. Mantener cierre visible y espacio de lectura suficiente. |
| Alta | Imágenes | Odontología usa un recurso de 90 × 60 ampliado como fotografía de tarjeta. | Reemplazar por una fotografía apropiada y de resolución suficiente. Revisar los demás recursos antes de ampliarlos. |
| Alta | Contacto | «04 líneas oficiales» contradice los tres números visibles. | Corregir la cifra o retirar ese indicador decorativo; conservar los números confirmados. |
| Alta | Coherencia | Odontología muestra dos conteos de tratamientos distintos. | Explicar si son grupos y procedimientos o unificar la métrica usando el catálogo confirmado. |
| Alta | Laboratorio móvil | Catálogo completo de unos 19000 px de recorrido. | Aprovechar búsqueda y categorías; presentar grupos resumidos y desplegables con acceso a todas las pruebas. |
| Media | Identidad | Azul, índigo, turquesa, dorado y diferentes degradados compiten en ciertas plantillas. | Consolidar la función de cada color; azul para identidad, turquesa para orientación, dorado para respaldo y verde para WhatsApp. |
| Media | Cabeceras | Los títulos principales varían entre unos 52 y 68 px en páginas equivalentes. | Definir escalas por longitud y plantilla, sin imponer una reducción global. |
| Media | Navegación | Conviven Inicio, menú Servicios y accesos repetidos al mismo destino. | Mantener el navbar actual y dar prioridad a servicios y contacto; aumentar la superficie táctil, no necesariamente el tamaño del texto. |
| Media | Mensajes de acción | «Reservar cita», «Solicitar una prueba» y «Consultar disponibilidad» pueden dirigir al mismo canal. | Uniformar el significado: coordinar atención o consultar por WhatsApp, sin sugerir una confirmación automática. |
| Media | Splash | La secuencia completa se repite entre documentos. | Conservar el efecto institucional; acortar la transición del navbar para no ralentizar recorridos sucesivos. |
| Media | Inicio: hero | La fotografía es auténtica pero se reutiliza en muchas entradas. | Mantener una foto humana, corregir encuadre y exposición, y asignar fotografías distintas a los otros servicios. |
| Media | Inicio: Nosotros | Collage, misión, visión y franja informativa compiten con la introducción a servicios. | Simplificar las frases y mantener la misión/visión completa en Nosotros, conservando una presentación institucional breve en Inicio. |
| Media | Inicio: catálogo | «Qué atención necesitas» y «Tres áreas integradas» se suceden y solapan destinos. | Diferenciar claramente catálogo clínico y atención de personas/empresas, o consolidar la presentación manteniendo todos los accesos. |
| Media | Inicio: digital | Salud ocupacional, resultados y consulta en línea son bloques extensos consecutivos. | Separar visualmente pacientes y empresas y reunir accesos relacionados en una presentación más corta. |
| Media | Clientes | Los logotipos originales tienen proporciones distintas. | Ajustar su peso óptico individual; conservar el carrusel automático y su pausa al pasar el cursor o enfocar. |
| Media | Nosotros | Los contadores se reactivan al pasar el cursor. | Mantener los números y colores; animar una vez al entrar y dejarlos estables al leerlos. |
| Media | Servicios | El directorio usa una cabecera diferente y fotografías de fuerza visual desigual. | Homologar su presentación con las páginas internas y sustituir los recursos débiles sin cambiar la navegación. |
| Media | Especialidades | La numeración, etiquetas, iconos, chips y llamada a la acción cargan algunas tarjetas. | Dar prioridad a nombre, imagen y descripción; alinear iconos, textos y acciones en todas las tarjetas. |
| Media | Detalles y modales | Hematología y Ginecología comparten encabezados genéricos como «Atención profesional y cercana en Cañete». | Adaptar el orden informativo a especialidad, análisis, examen o tratamiento. Usar solo información validada. |
| Media | Modal de servicio | Imagen lateral y bloques repetidos reducen el espacio útil. | Imagen proporcionada, título y resumen arriba; contenido diferenciado y contacto visible; en móvil evitar foto demasiado alta. |
| Media | Salud ocupacional | La imagen y los mensajes se repiten respecto a Inicio. | Profundizar aquí en las soluciones para empresas y distinguir Administración de Área Comercial. |
| Media | Acreditaciones | Varios enlaces repiten el mismo nombre de documento. Las tarjetas abiertas generan alturas dispares. | Documento principal con accesos secundarios de fuente, periodo visible y filas o acordeones que no dejen huecos de rejilla. No reponer el aviso ni el botón retirados. |
| Media | Instalaciones | Fotografías de diferentes encuadres y proporciones. | Separar filtros útiles y definir recortes por retrato/ambiente; mostrar originales completos en visor. |
| Media | Contacto | El hero y los indicadores retrasan los contactos en móvil. | Priorizar los tres departamentos, horario y ubicación. Reducir la introducción y hacer explícito el destino de cada botón. |
| Media | Footer | Cinco columnas se convierten en un bloque de unos 1255 px en móvil. | Mantener el orden de escritorio; agrupar enlaces secundarios en móvil, con contactos visibles y tipografía legible. |
| Media | Footer: soporte | Documentación API y Estado del Sistema no describen bien la necesidad de un paciente. | Priorizar preguntas frecuentes, resultados y atención empresarial; conservar accesos técnicos en un lugar secundario si se requieren. |
| Media | Páginas secundarias | Equipo médico, resultados, archivo, recursos y novedades conservan componentes anteriores. | Homologar encabezado, contenedores, botones y pie para que no parezcan otra web. |
| Media | Modos de color | El tema oscuro funciona, pero las fotografías son muy oscuras en ciertos bloques. | Revisar filtros y capas por fotografía y por tema; evitar aclarar u oscurecer todo el sitio con una sola regla. |
| Media | Elementos flotantes | Mascota y WhatsApp compiten por las esquinas, especialmente en móvil. | Conservar sus posiciones solicitadas, mantener estable la zona de pulsación y ajustar el movimiento de la ilustración. |
| Baja | Textos legales | Contenido extenso y diferentes bloques de enlaces. | Mantener un ancho cómodo de lectura, índice, subtítulos y acciones de contacto claras. No alterar el texto jurídico en un ajuste visual. |

## Reglas visuales propuestas

1. Conservar los colores institucionales y las fotografías reales del establecimiento.
2. Usar una familia sans serif coherente. La base actual ya utiliza Segoe UI/Arial, no Times New Roman en el contenido general.
3. Reservar los degradados intensos para acciones o acentos; utilizar fondos suaves en contenido de lectura.
4. Mantener cuatro tarjetas por fila cuando el ancho lo permita; dos en tablet y una en móvil si el texto lo exige.
5. No forzar todas las secciones a 100vh ni reducir indiscriminadamente todos los márgenes.
6. Mantener las animaciones como mejora visual y no como requisito para mostrar contenido.
7. Uniformar textos de botones por intención y canal real.
8. No añadir formularios de citas, botones de pausa al carrusel, barras retiradas ni avisos institucionales eliminados.

## Orden de trabajo

1. Resolver legibilidad, imágenes de baja calidad, cifras contradictorias y coexistencia de chat/cookies.
2. Consolidar el recorrido de Inicio y reducir repeticiones sin perder información ni rutas.
3. Homologar plantillas de categorías, páginas individuales, modales y secciones heredadas.
4. Ajustar tema oscuro, fotografías, hover, contadores, splash y carruseles.
5. Validar a 320, 390, 768, 1365 y 1600 px, con teclado y zoom de 200 %, antes de volver a publicar.

## Criterios de accesibilidad de referencia

- Contraste mínimo de texto: 4,5:1 para texto normal y 3:1 para texto grande, con las excepciones definidas por WCAG. Fuente: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- WCAG 2.2 establece 24 × 24 CSS px o las excepciones aplicables para tamaño mínimo de objetivo. Para comodidad en acciones principales se recomienda apuntar a 44 × 44 px; esto no convierte todo enlace menor de 44 px en un incumplimiento. Fuente: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Los posibles problemas de contraste sobre fotografías y degradados necesitan medición del fondo efectivo; no se declara conformidad completa a partir de una impresión visual.

## Archivos de evidencia

Las mediciones, capturas y ejemplos de chat se encuentran en revision/auditoria-visual-2026-11-11/. Los archivos verified-* corresponden a comprobaciones adicionales de estados. El mapa gris en capturas locales corresponde al bloqueo de conexiones externas del entorno de revisión.

## Rutas incluidas

- /
- /archivo
- /contacto
- /documentos
- /equipo-medico
- /galeria
- /legal/cookies
- /legal/privacidad
- /legal/proteccion-datos
- /legal/terminos-condiciones
- /nosotros
- /novedades
- /recursos
- /resultados
- /salud-ocupacional
- /servicios
- /servicios/analisis-clinicos/bioquimica
- /servicios/analisis-clinicos/diagnostico-de-embarazo
- /servicios/analisis-clinicos/hematologia
- /servicios/analisis-clinicos/hormonas
- /servicios/analisis-clinicos/inmunologia
- /servicios/analisis-clinicos/marcadores-tumorales
- /servicios/analisis-clinicos/microbiologia
- /servicios/analisis-clinicos/parasitologia
- /servicios/analisis-clinicos/patologia
- /servicios/analisis-clinicos/perfiles
- /servicios/analisis-clinicos/uroanalisis
- /servicios/atencion-domicilio
- /servicios/consultorio-dental/extracciones-dentales
- /servicios/consultorio-dental/obturaciones-luz-halogena
- /servicios/consultorio-dental/protesis-parciales-completas
- /servicios/consultorio-dental/protesis-removible
- /servicios/consultorio-dental/puentes-fijos
- /servicios/diagnostico
- /servicios/especialidades
- /servicios/especialidades/cardiologia
- /servicios/especialidades/ginecologia
- /servicios/especialidades/medicina-general
- /servicios/especialidades/medicina-interna
- /servicios/especialidades/neurologia
- /servicios/especialidades/psicologia
- /servicios/especialidades/psiquiatria
- /servicios/especialidades/traumatologia
- /servicios/examenes-medicos/audiometria
- /servicios/examenes-medicos/descarte-covid-19
- /servicios/examenes-medicos/ecografia-6d
- /servicios/examenes-medicos/electrocardiograma
- /servicios/examenes-medicos/espirometria
- /servicios/examenes-medicos/psicosensometria
- /servicios/examenes-medicos/radiografia-digital
- /servicios/examenes-medicos/salud-ocupacional-empresas
- /servicios/laboratorio-clinico
- /servicios/odontologia
