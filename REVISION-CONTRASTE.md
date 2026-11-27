# Revisión de contraste - 28 de octubre de 2026

Se revisaron 18 rutas públicas en los dos temas, con cambios de tema asentados antes de medir los colores. Se corrigieron textos heredados claros sobre fondos pastel y textos oscuros sobre superficies del modo oscuro.

## Componentes corregidos
- Lista de Salud Ocupacional y sus iconos.
- Leyendas pequeñas y enlaces sobre superficies claras.
- Acciones de Documentos, Galería y llamadas a la atención.
- Enlaces legales y créditos del footer.
- Indicadores de resultados, etiquetas de beneficios y acceso digital.
- Bloques de gestión, cifras y distintivos en modo oscuro.
- Enlaces de tarjetas y pestañas de información complementaria.
- Portales de resultados y controles de recursos heredados.
- Títulos, acciones y botones de cierre de las ventanas de detalle.

## Validación
Compilación TypeScript/Vite correcta. Recorrido de 36 combinaciones ruta/tema; revisión visual de Salud Ocupacional en ambos temas; apertura de apartados desplegables y prueba de la ventana de especialidad en móvil y oscuro. La comprobación de contraste aproxima superficies degradadas; las tarjetas con fotografía se revisan visualmente y se conservan sus overlays oscuros. No se trata de una certificación de accesibilidad.

Los cambios se concentran en `frontend/src/theme-contrast.css`, sin modificar la distribución ni los datos de contacto.
