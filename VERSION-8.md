# Inicio con fotografías y mayor contraste

15 de octubre de 2026.

- Portada con tipografía más marcada, acentos azul/turquesa, composición fotográfica y un elemento flotante de apoyo.
- Ocho servicios con fotografía de fondo, superposición para lectura e interacción de acercamiento.
- Ocho especialidades con fondos fotográficos, iconos y colores diferenciados. La búsqueda y los enlaces se conservan.
- Laboratorio con fondo azul oscuro y acentos turquesa para diferenciarlo del resto del recorrido.
- Fotografías de apoyo en empresas, accesos digitales y atención a domicilio.
- Ajustes en tarjetas del equipo, proceso de atención, valores y contacto.
- Botón flotante circular verde con el símbolo de WhatsApp, conservando el teléfono publicado. El nombre accesible identifica su destino y el texto de apoyo aparece al enfocarlo o pasar el cursor.

## Imágenes nuevas

Se crearon seis imágenes ilustrativas: consulta, diagnóstico, bienestar, movilidad, radiografía y odontología. Están en frontend/public/images/apoyo. Los PNG conservan los recursos originales generados; las páginas utilizan las versiones WebP para reducir el peso de descarga.

Son recursos gráficos de apoyo y no fotografías documentales del policlínico, su personal o sus instalaciones. Las fotografías reales de portada, ambientes y profesionales siguen diferenciadas. Las imágenes nuevas no se incorporan como pruebas de infraestructura ni como acreditaciones institucionales.

## Comprobación

Compilación de TypeScript y Vite. Revisión de navegador con tools/review-vivid-home.cjs: imágenes cargadas, ocho servicios y especialidades, enlace de WhatsApp, búsqueda, tamaños 390/768/1440 y ambos temas. Movimiento decorativo reducido según preferencia de accesibilidad, conservando el comportamiento automático del carrusel de clientes solicitado previamente.
