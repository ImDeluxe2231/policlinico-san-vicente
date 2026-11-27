# Asistente informativo Vicente

El asistente funciona exclusivamente en el navegador. No requiere autenticación, endpoints, modelos de Django ni una base de datos. No se modificó el backend de otros módulos.

## Archivos

- `frontend/src/approved/app/chatbotFaq.ts`: diez categorías de respuestas institucionales, enlaces internos y mensajes predeterminados. Fuente: información publicada en Home, catálogo de servicios, Contacto y Documentos del proyecto. No incluye tarifas ni medios de pago no publicados.
- `frontend/src/approved/app/MedicalChatbot.tsx`: conversación temporal mediante estado React, búsqueda de intención, respuestas alternativas y accesibilidad.
- `frontend/src/approved/app/chatbot.css`: presentación adaptable en ambos temas y movimiento reducido.
- `frontend/src/approved/contactConfig.ts`: número oficial compartido con los botones flotantes de Home, subpáginas y páginas heredadas. `whatsappUrl` codifica únicamente mensajes predeterminados mediante `encodeURIComponent`.

## Privacidad y derivación

Los mensajes no se escriben en localStorage, sessionStorage, cookies, archivos ni servicios externos. Se conservan solo mientras vive el componente. Recargar o reiniciar elimina el estado de la conversación. La preferencia de tema y otros usos preexistentes del almacenamiento del sitio son independientes del asistente.

El asistente no pide nombre, correo, teléfono ni información clínica. Se retiraron la lógica obsoleta de recopilación de datos y los textos que ofrecían formularios de reserva. No confirma citas ni mensajes enviados. WhatsApp se abre solo al pulsar el enlace; el usuario revisa y envía allí el texto. Ninguna pregunta escrita, dato personal o historial se concatena al enlace.

Las respuestas son reglas locales, no un modelo generativo ni un diagnóstico. Para preguntas no reconocidas se muestra orientación breve y un enlace al canal oficial. El contacto ocupacional especializado sigue indicado en la respuesta, pero la derivación del asistente utiliza el mismo número general oficial del botón flotante.

## Validación

`npm run build --prefix frontend`

`node tools/review-chatbot-reference.cjs`

La revisión verifica las diez categorías, intención y respuesta alternativa, enlaces oficiales sin contenido del chat, almacenamiento del sitio intacto, reinicio y recarga, Escape y devolución del foco, dimensiones móviles y ambos temas. Las capturas quedan en `revision/chatbot-*.png`.


## Interfaz basada en referencia — 29 de octubre de 2026

Cabecera con avatar ilustrado del asistente, cuatro tarjetas principales, seis temas adicionales, preguntas sugeridas, mensajes con hora y derivación oficial a WhatsApp. Reconoce saludos, agradecimientos y despedidas; Finalizar conversación muestra despedida y permite iniciar otra. Cerrar el panel solo lo minimiza. Al recargar, la conversación se reinicia.

La ilustración identifica al asistente virtual; no es la fotografía de un profesional del policlínico. No se incorporaron adjuntos, reservas, servicios generativos ni funciones de almacenamiento.

`review-chatbot-reference.cjs` verifica escritorio y móviles de 390 y 360 px, ventana de 1365×600, ambos temas, respuestas, saludos/despedidas, reinicio, Escape, WhatsApp sin texto de conversación y ausencia de peticiones de API del chat o cambios en el almacenamiento del sitio. Capturas: `revision/vicente-reference-*.png`.


## Organización actual

La versión actual separa la bienvenida de la conversación. Usa un monograma de Vicente en la cabecera, cuatro tarjetas temáticas, temas adicionales bajo demanda, un acceso oficial de WhatsApp visible y una sola tarjeta contextual para la última respuesta. Los mensajes anteriores permanecen en el estado temporal de React. No hay preguntas sugeridas duplicadas ni avatar de profesional.

Validación actual: `node tools/review-chatbot-professional.cjs`. Capturas: `revision/vicente-professional-*.png`. Se verifica bienvenida/conversación, consultas reconocidas y alternativas, saludo/despedida, reinicio, WhatsApp, privacidad, cierre con Escape y tres resoluciones en ambos temas.
