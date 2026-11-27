# Revisión puntual del ritmo vertical

28 de octubre de 2026. Ajuste de distribución del sitio existente, sin rediseño.

Se inspeccionaron Inicio, Nosotros, directorio, laboratorio, diagnóstico, odontología, empresas, documentos, galería, Contacto, fichas individuales, páginas legales y las páginas conservadas de resultados, equipo, archivo, recursos, novedades y salud asistencial. Estas 18 páginas representan las plantillas compartidas de las demás fichas y apartados.

## Ajustes aplicados

| Componente | Problema observado | Corrección |
| --- | --- | --- |
| Cabeceras de Nosotros, Empresas y Contacto | Alturas mínimas de 700–720 px añadían espacio anterior al contenido en escritorio. | Altura definida por el contenido, manteniendo el fondo y sus elementos. En Nosotros se equilibra además el espacio entre las migas y el titular. |
| Información de atención dentro de Nosotros en Inicio | Se acumulaba su margen superior con el cierre del texto anterior. | Margen local de 36 px en escritorio/tableta y 32 px en móvil. |
| Animación de resultados | La imagen 16:9 estaba dentro de una altura fija de hasta 500 px, que añadía bandas sin ampliar el contenido. | Altura automática con la proporción nativa, sin recortar ni sustituir la animación. |
| Resultados en móvil | La cuadrícula apilada conservaba un gap de 75 px del escritorio. | Separación entre filas de 32 px, sin modificar la separación horizontal de escritorio. |
| Collage y texto de Inicio en móvil | Separación entre filas de 45 px, sumada a los márgenes internos. | Gap local de 32 px; se conservan las imágenes y sus alturas. |
| Gestión documental en móvil | Se sumaban 40 px entre filas y el padding superior de la columna de texto. | Gap de 24 px y padding vertical de texto de 12/20 px. |
| Pestañas de servicios en móvil | Un control de 35 px acumulaba 76 px de margen vertical. | Márgenes locales de 24/26 px. |
| Catálogo conectado de laboratorio | Heredaba un padding mayor que sus secciones vecinas. | Padding de 72 px en escritorio, 64 px en tableta y 56 px en móvil. |
| Confirmaciones de formularios y reclamos | Se reservaban alturas mínimas de 520–620 px para un mensaje corto. | Altura natural del contenido y padding de 28–36 px. |

No se modificó el espaciado global de `.section`. Las cabeceras clínicas que ya se ajustaban a su contenido, los mapas, collages, tarjetas fotográficas, solapamientos del directorio, header, footer y las plantillas anteriores se conservaron cuando no presentaban una separación injustificada. Un iframe de mapa o un fotograma claro de una animación no se trataron como contenedores vacíos.

## Archivos y comprobación

Los ajustes están aislados en `frontend/src/spacing-refinement.css`, importado al final de `frontend/src/main.tsx`. Solo se utilizan propiedades de espaciado, altura y proporción. No se modificaron textos, archivos de imágenes, fuentes, colores, animaciones, lógica de formularios ni backend.

La compilación TypeScript/Vite pasó. El script `tools/review-spacing-final.cjs` compara la misma página antes y después de activar los ajustes en 390, 768 y 1365 píxeles y ambos temas. Comprueba los textos de encabezados, sus colores y tipografías, los recursos gráficos, el número de formularios y el desbordamiento horizontal. Las medidas y capturas quedan en `revision/espaciado-verificado.json` y `revision/ritmo-final-*.png`.

Las mediciones iniciales de exploración entre navegaciones no se utilizan como comparación definitiva: la comprobación final activa y desactiva la capa CSS sobre el mismo documento y deja estabilizar cada resolución antes de medir. Los mapas y servicios externos no se solicitaron desde las pruebas locales.

Resultado final: 108 combinaciones de página, resolución y tema aprobadas; sin cambios de identidad/contenido ni desbordamiento horizontal en la comprobación. También se verificó que la hoja nueva solo declara propiedades de espaciado, altura y proporción.


## Ajuste compacto — 28 de octubre

Se redujo el espacio entre las migas de navegación y el título de Nosotros a 20 px (16 px en móvil). Las plantillas de contenido identificadas usan 40 px por extremo y 28 px en móvil, en lugar de los 68–110 px anteriores. El footer ahora distribuye marca y redes en una fila superior y los cuatro grupos de enlaces debajo; conserva sus 26 enlaces. Se preservan colores, tipografías, imágenes y comportamiento.

Validación: compilación TypeScript/Vite correcta y comprobación de Inicio, Nosotros, Servicios y Contacto a 390, 768 y 1365 px, sin desbordamiento horizontal. Capturas revisadas de la cabecera de Nosotros y del footer.
