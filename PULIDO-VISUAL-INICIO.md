# Pulido visual del inicio

Implementación local del 29 de octubre de 2026. Se conserva el orden de las diez secciones, el navbar, las fotografías institucionales, los destinos de contacto, las páginas internas y la lógica del chatbot. No se modificaron el backend ni las bases de datos.

## Cambios

- Navbar: indicador de sección activa, sombra al desplazar, desplegables con estado accesible y cierre mediante Escape.
- Hero: entrada escalonada, acercamiento fotográfico más discreto, etiquetas proporcionadas y respuesta de botones.
- Nosotros: collage reajustado, misión/visión en bloques equivalentes, franja de información legible y compacta en móvil.
- Directorio: cuatro tarjetas alineadas en escritorio y una columna legible en móvil, con foco y transiciones de iconos/fotografías.
- Tres áreas: prestaciones resumidas sin quitar servicios; el texto original permanece como descripción de cada elemento y las páginas internas conservan el detalle. Se mantiene el ajuste a zoom 100% en escritorio.
- Empresas: equilibrio entre imagen, beneficios y contactos; entrada discreta de beneficios, sin movimiento permanente de la acreditación.
- Resultados: cuatro capacidades con iconos sustituyen las barras decorativas sin métricas; marco de navegador y captura estable de la misma demostración ya presente en el proyecto.
- Consulta online: icono de videollamada en lugar de reproducción, beneficios alineados y acceso externo conservado.
- Gestión: fotografía existente y miniaturas de la primera página de dos PDF reales enlazadas a sus originales. Las etiquetas conservan los años publicados, sin afirmar vigencia nueva.
- Clientes: proporciones ópticas, bordes suaves, desplazamiento automático pausado por hover/foco y navegación horizontal con teclado. Movimiento reducido desactiva la animación.
- FAQ: transiciones de categorías y acordeones con altura natural, estado accesible e interacción conservada.
- Footer: navegación legal aislada de las reglas del menú móvil; columnas compactas y contacto móvil a todo el ancho. Botones flotantes más pequeños en móvil.

## Archivos

- frontend/src/approved/Home.tsx
- frontend/src/home-polish.css (estilos acotados al Home; corrección de navegación legal compartida)
- frontend/src/main.tsx (carga de la hoja de estilos)
- frontend/public/images/documentos/constancia-registro.png
- frontend/public/images/documentos/acreditacion-2023-2024.png
- frontend/public/images/approved/results-system-static.png
- tools/review-home-polish.cjs y tools/capture-existing-results.cjs

Se conservan los PDF y la demostración animada originales. No se instalaron dependencias.

## Verificación

- Compilación TypeScript/Vite correcta.
- review-home-polish.cjs: 1365, 1024, 768, 390 y 360 px, ambos temas, sin desbordamiento horizontal ni imágenes rotas; diez secciones conservadas. Revisa posición de enlaces legales, ancho del contacto móvil, menús y centrado del desplegable, estado activo, acordeones, clientes, movimiento reducido, menú móvil y apertura del chatbot; sin errores de JavaScript detectados.
- review-offers-fit.cjs: sección de tres áreas dentro de la altura disponible en 1365×600, 1365×768, 1280×650 y 1024×768; móvil sin desbordamiento horizontal.
- audit-review.py: 62 rutas sin hallazgos; inventario conservado (21 servicios, 8 páginas institucionales, 20 textos archivados, 136 imágenes originales, 5 documentos, 103 análisis y 4 profesionales).
- Capturas de revisión en revision/polish-*.png e informe de mediciones en revision/home-polish-review.json.

Las verificaciones utilizan el código compilado y el puente local de Django. No se inician sesiones ni se envían mensajes en plataformas externas. No constituye una certificación WCAG completa.
