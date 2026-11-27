# Redes, especialidades, laboratorio y solicitudes

15 de octubre de 2026.

## Redes sociales

Los enlaces principales de Facebook, Instagram y YouTube muestran símbolos vectoriales reconocibles de cada red, dentro de una presentación consistente. El segundo perfil publicado de Facebook se conserva como acceso secundario. No se han sustituido los enlaces de la institución por cuentas de Medyxia.

## Especialidades

Se elimina el efecto de la regla antigua `.specialties svg { margin-left:auto }` sobre los iconos de las tarjetas. Los símbolos tienen tamaño fijo, centrado horizontal y vertical y no se desplazan al variar el título. Las tarjetas incorporan descripciones más completas basadas en el alcance ya presentado en las fichas.

## Laboratorio

Once áreas seleccionables con título, explicación propia, número de análisis del catálogo y hasta cuatro ejemplos recuperados del backend. La selección cambia también la fotografía principal. Hay miniaturas para alternar entre el laboratorio real, una imagen ilustrativa de microscopía y otra de muestras.

Los ejemplos proceden del catálogo existente, no de una lista nueva de servicios. Las explicaciones orientan sobre el contenido del directorio y la coordinación; no establecen preparación universal ni interpretan resultados. El responsable clínico debe revisar el contenido antes de publicar.

Referencias generales consultadas para la redacción: [Pruebas de laboratorio, MedlinePlus](https://www.medlineplus.gov/spanish/laboratorytests.html), [Análisis de orina](https://medlineplus.gov/spanish/ency/article/003579.htm), [Niveles hormonales](https://www.medlineplus.gov/spanish/ency/article/003445.htm), [Marcadores tumorales](https://medlineplus.gov/spanish/pruebas-de-laboratorio/marcadores-tumorales/). No se han añadido promesas diagnósticas ni instrucciones sobre medicación.

Las dos nuevas fotografías de apoyo son ilustrativas y están guardadas junto a sus versiones WebP en frontend/public/images/apoyo. La fotografía identificada como «Nuestro laboratorio» mantiene el recurso real del policlínico.

## Formularios

Presentación en dos columnas para escritorio, con panel visual institucional, explicación del proceso y teléfono. El área de campos se organiza en datos de contacto y coordinación de la atención. En móvil se utiliza una columna y un encabezado compacto.

Se conservan la validación del servidor, la selección previa del servicio, los campos empresariales y de domicilio, el consentimiento, el estado de envío y el comprobante con código. Los campos de fecha y hora siguen siendo preferencias sujetas a confirmación.

## Revisión

Compilación TypeScript/Vite y pruebas de navegador con tools/review-refinement.cjs: símbolos de redes, centrado geométrico de iconos, cambios de laboratorio e imágenes, búsqueda y formularios en 390/768/1440, ambos temas. El recorrido funcional general se revisa con tools/review-local.cjs.
