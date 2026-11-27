# Identidad y organización del sitio San Vicente

## Propósito de esta etapa

Dar continuidad visual al sitio a partir del logo oficial, ordenar el inicio y ofrecer una referencia común para las páginas internas. Es una propuesta implementada para revisión; no implica aprobación institucional ni publicación en producción.

## Colores y funciones

| Función | Claro | Oscuro | Uso |
|---|---|---|---|
| Azul institucional | `#272493` | `#B0B7FF` | Identidad, enlaces y acentos principales |
| Azul profundo | `#17154F` | `#141330` | Fondos institucionales y contraste |
| Dorado | `#BA944B` | `#D8B96F` | Líneas, marcos, indicadores y detalles del logo |
| Dorado de texto | `#80601E` | `#ECD398` | Etiquetas legibles sobre fondos claros u oscuros |
| Turquesa | `#008796` | `#67D9D4` | Detalles de salud, iconos e interacción |
| Superficie | `#FFFFFF` | `#1A2036` | Tarjetas y formularios |
| Fondo general | `#F8F9FD` | `#101425` | Fondo de página |

El dorado decorativo no se utiliza como color de párrafos sobre blanco. Los botones principales conservan texto blanco sobre azul oscuro. WhatsApp y las marcas de redes sociales mantienen sus colores identificables.

## Jerarquía y componentes

- Arial/Helvetica como familia común, sin mezclar títulos serif con títulos sans serif.
- Un único título principal por página. Los títulos de sección comparten escala, peso y separación.
- Texto normal de 14 a 16 px según el componente; los textos de apoyo son menores y secundarios.
- Espaciado de secciones: 72 px en escritorio, 54 px en tablet y 46 px en celular.
- Tarjetas con borde fino, radio base de 18 px y elevación breve al interactuar.
- Botón principal azul; enlaces secundarios azules; detalles dorados; iconos de apoyo turquesa.
- Campos de formulario con borde, foco visible, etiquetas y errores explícitos. Se conserva el consentimiento y la confirmación de la solicitud.

La composición de la portada y de Quiénes somos conserva las referencias compartidas. La estructura y las funciones de la navegación fija se mantienen.

## Inicio: ocho bloques

1. Presentación del policlínico, carrusel y accesos rápidos.
2. Servicios: ocho accesos visuales y enlace al directorio completo de 13 servicios.
3. Especialidades: las ocho especialidades y búsqueda por nombre.
4. Empresas: bloque de salud ocupacional con tratamiento azul y dorado.
5. Nosotros: presentación breve, misión, visión, galería y documentos.
6. Equipo médico: resumen de los cuatro profesionales publicados, con acceso a la página completa.
7. Clientes: carrusel de referencias, automático y con pausa al pasar el cursor.
8. Contacto: ubicación, teléfono y acceso a los canales completos.

El carrusel de fotografías y áreas del laboratorio, su catálogo, los pasos de coordinación, los documentos y la galería completa se consultan en sus páginas internas. Su información permanece disponible. Se evita repetir estas presentaciones completas en el inicio.

## Imágenes

El inventario de esta etapa está en `INVENTARIO-VISUAL.csv`; la procedencia se conserva en `FUENTES-IMAGENES.json` y `FUENTES-REDISENO.json`, en la raíz del proyecto.

Se distinguen fotografías del personal y establecimiento, recursos ilustrativos de las publicaciones originales e ilustraciones generadas para las referencias de diseño. Estas últimas no documentan instalaciones o personas reales y mantienen su identificación en Nosotros.

No se modifica el logo ni se presentan nuevos datos de atención, cifras o acreditaciones. Las fotografías de servicios pueden ser ilustrativas; la disponibilidad se confirma con el policlínico.

## Movimiento

La presentación cambia cada seis segundos y se pausa por cursor o foco. Se conserva el movimiento del carrusel de clientes. Las tarjetas y botones tienen transiciones cortas. El contenido de las pestañas permanece estable para leerlo. Los efectos decorativos respetan la preferencia de movimiento reducido.

## Implementación y revisión

`frontend/src/brand-system.css` contiene los colores y acabados comunes de esta etapa. Se carga al final de las hojas existentes, que aún contienen las reglas estructurales de los componentes. No se ha realizado una sustitución completa de esas hojas.

Vista de componentes: abrir `guia-visual.html` en un navegador. Incluye cambio de tema y enlaces a los recorridos locales.

Comprobaciones: compilación TypeScript/Vite, revisión de páginas y tamaños con `tools/review-brand-phase.cjs`, pestañas de Nosotros y formularios de empresas y domicilio en base de datos aislada.

El componente completo del laboratorio se conserva en `/servicios/laboratorio-clinico/`, con cuatro fotografías automáticas, once áreas en una sola fila y el catálogo de análisis. Sus reglas de tamaño se separaron de la portada para que funcionen también dentro de la página interna.
