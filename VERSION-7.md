# Mejoras integrales del sitio

15 de octubre de 2026.

## Presentación pública

- Salud ocupacional: presentación empresarial, accesos a evaluaciones, coordinación y documentación, teléfono del área y formulario empresarial.
- Institución: entrada progresiva de contenido al desplazarse, tratamiento visual de misión y visión y movimiento suave de la fotografía.
- Equipo médico: presentación de profesionales y registros existentes, interacción en tarjetas e imágenes y coordinación según el servicio asociado.
- Contacto: canales diferenciados, ubicación, estados de interacción y formulario general. Se conservan los números, correo y horarios publicados; no se resuelven contradicciones de las fuentes inventando datos.
- Documentos y accesos: presentación coordinada con el resto del sitio, manteniendo archivos y accesos existentes.
- Inicio: movimiento suave en fotografías de portada, laboratorio e institución. Los efectos decorativos se desactivan al solicitar movimiento reducido; el carrusel de clientes conserva el comportamiento automático expresamente solicitado, sin botón y con pausa al pasar el cursor.

## Administración y avisos

- Identidad visual del policlínico aplicada al administrador técnico de Django.
- Recepción con accesos condicionados a permisos y columna de estado del aviso por correo.
- Estado persistente de los avisos, fecha del intento y diagnóstico sin mensajes sensibles del proveedor.
- Reintento desde la administración para avisos no enviados. Los avisos marcados como enviados se omiten.
- El mensaje interno incluye el código de solicitud; los datos personales y el mensaje se consultan en el portal autorizado.
- La solicitud se conserva aunque el proveedor de correo falle. El envío se ejecuta después de confirmar la transacción.

El envío real requiere configurar SMTP y activarlo expresamente en backend/.env. La entrega al servidor SMTP no garantiza lectura ni recepción en la bandeja de entrada. En esta etapa el envío es síncrono con tiempo de espera limitado; para un volumen alto deberá ejecutarse mediante una cola de tareas.

## Preparación de publicación

- Inicio disponible en el enrutamiento con DEBUG desactivado; los archivos estáticos deben servirse mediante la infraestructura de producción.
- robots.txt y sitemap.xml según configuración explícita.
- Dominio canónico obtenido de PUBLIC_SITE_URL, sin confiar en el Host enviado por el cliente.
- Indexación local desactivada. El archivo histórico, recursos, administración y API no se incluyen como páginas indexables.
- La aplicación pública sigue renderizada principalmente en React; esta configuración de metadatos no equivale a renderizar todo el contenido en el servidor.

## Verificación y límites

La suite backend incluye pruebas de formularios, permisos, catálogo, migración, notificaciones y metadatos. Los recorridos del navegador se revisan con tools/review-local.cjs y tools/review-integral.cjs.

La auditoría local comprueba los 20 textos, 136 recursos gráficos y 5 PDF recuperados. Quedan registradas una URL que devolvía 404 y una imagen que no pudo recuperarse. Preservar estos archivos no sustituye la aprobación editorial y médica de cada página.

La publicación depende todavía del alojamiento, dominio, secretos, proveedor de correo, respaldos, revisión de contenido y documentos legales del policlínico. Se conservan temporalmente los portales de las dos webs anteriores, según el alcance vigente.
