# Integración del diseño aprobado

28 de octubre de 2026. Proyecto local del Policlínico San Vicente.

La estructura visual procede del archivo `Policlinico San Vicente Diseño Web (Copia).zip` compartido para esta revisión. Es un export de React y CSS de Figma Make, no un archivo editable `.fig`. Se adaptó al proyecto existente, sin ejecutar sus scripts de instalación o publicación ni importar instrucciones del archivo.

## Composición integrada

El inicio utiliza la distribución del ZIP: presentación y accesos rápidos, carrusel destacado, presentación institucional, información de atención, directorio médico, servicios por público, áreas de atención, salud ocupacional, entrega de resultados, gestión digital, documentos, indicadores, clientes, preguntas frecuentes y solicitud de atención.

Se incorporaron las páginas de Nosotros, catálogo de servicios, familias de especialidades/laboratorio/exámenes/odontología, atención a domicilio, salud ocupacional, fichas individuales, documentos, galería, contacto y los documentos legales del diseño. El inventario de nuevas rutas está en `backend/website/data/approved_routes.json`. Con las páginas principales, el recorrido visual cubre 47 direcciones.

Se aplican los tonos índigo, turquesa y dorado y los degradados del proyecto, con ajustes para ambos temas. El CSS del diseño nuevo está aislado bajo `#approved-design`; el de los formularios y páginas anteriores, bajo `#legacy-design`. La navegación de las páginas renovadas corresponde al ZIP. WhatsApp permanece en la esquina inferior derecha y el asistente se sitúa a la izquierda.

## Conexión con el proyecto existente

- Django, SQLite, administración, permisos, seguimiento y solicitudes permanecen en uso.
- Los formularios guardan directamente desde su interfaz del ZIP, con consentimiento, validación del servidor y código PSV real, sin abrir el formulario anterior. Se incluyen los campos de dirección y distrito para atención a domicilio. El registro no confirma una cita.
- Las especialidades consultan título, descripción, presentación, temas, preguntas frecuentes e información complementaria del backend. Se respeta su publicación y su selección de imagen; una especialidad despublicada no puede abrirse en la nueva dirección.
- El laboratorio conserva el buscador de los 103 análisis y las 11 áreas. Se agregó diagnóstico de embarazo, ausente en el catálogo del ZIP.
- El archivo institucional, biblioteca, equipo, resultados y publicaciones conservados siguen accesibles. No se eliminaron los originales ni las fuentes de las dos webs.
- Los cinco PDF recuperados utilizan archivos locales; también se localizaron las dos imágenes documentales del ZIP que ya estaban archivadas. Los portales de resultados y referencias oficiales que corresponden a servicios externos siguen siendo enlaces externos.

No todos los textos y composiciones de la portada del ZIP son editables desde Django: parte de la presentación sigue en los componentes React. Esta integración no añade carga de archivos desde el ordenador al administrador.

## Recursos y datos en revisión

Se conservaron los 38 recursos originales del ZIP y se generaron derivados WebP: 24.948.629 bytes frente a 3.005.028 bytes para el conjunto derivado. La animación de resultados mantiene sus fotogramas. Las imágenes remotas utilizadas como ilustraciones se reemplazaron por recursos locales relacionados con cada área. El inventario se genera en `revision/imagenes-diseno-aprobado.json`.

Se neutralizaron cifras de antigüedad, pacientes y porcentajes que no contaban con confirmación, manteniendo los espacios visuales del diseño. El contenido clínico, disponibilidad, registros, RUC, textos legales y vigencia documental siguen sujetos a validación institucional.

Los documentos legales muestran una advertencia de revisión. El Libro de Reclamaciones guarda comunicaciones en Django, con validación, CSRF, límite de intentos, protección ante duplicados y código LR real. El administrador dispone de seguimiento restringido por permisos. Su uso institucional requiere validación; no se afirma cumplimiento legal por el hecho de guardar un registro. El asistente es una orientación de interfaz, no un sistema de diagnóstico ni un canal clínico.

## Verificación

- Compilación TypeScript/Vite aprobada.
- 63 pruebas Django aprobadas, incluidas rutas nuevas y despublicación de especialidades.
- Recorrido de 47 páginas en 390 y 1365 píxeles, ambos temas, con comprobación de imágenes y ausencia de desbordamiento horizontal.
- Solicitudes desde Inicio y Empresas guardadas y visibles en recepción en una copia aislada de la base de datos, sin enviar avisos externos.
- Comprobación adicional de los componentes afectados al finalizar: textos y preguntas del backend, catálogo de 103 análisis, 11 áreas, menú con Escape, archivo conservado y posiciones de controles flotantes.

Scripts: `tools/review-approved.cjs`, `tools/review-approved-workflows.cjs` y `tools/review-approved-final.cjs`. Las capturas están en `revision/final-aprobado-*.png`.

La revisión de navegador utiliza el adaptador local de Django. El entorno de herramientas no permitió comprobar un servidor mediante socket local; tampoco se probaron mapas ni portales externos. Para la revisión en el equipo habitual, abrir esta carpeta en VS Code, ejecutar `INICIAR-SAN-VICENTE.cmd` y visitar `http://127.0.0.1:8002/`. No se ha publicado esta versión.

## Conservación y continuación

La referencia extraída está en `referencias/diseno-aprobado/`. Los componentes adaptados están en `frontend/src/approved/`. Se guardó una copia del frontend anterior en `revision/frontend-antes-integracion-20261027.zip`, sin credenciales ni base de datos.

La siguiente revisión debe comparar esta integración con el diseño aprobado junto a la ingeniera, registrar ajustes concretos y confirmar los datos señalados en `contenido/MATRIZ-REVISION.csv`. Las plantillas legales, el libro de reclamaciones y la configuración de publicación no deben considerarse aprobados por una comprobación visual o técnica.

## Cierre funcional del export

Los formularios del export usan ConnectedForm; el chat vuelve a responder preguntas escritas y permite preparar el contacto por los canales elegidos. Reclamos y quejas se guardan en un modelo propio, consultable por personal autorizado en Administración. Las pruebas de cierre usan una base aislada, sin enviar mensajes externos. La migración 0007 agrega el registro de reclamos. Las páginas, secciones y recursos del ZIP se mantienen integrados; la publicación, el correo real y la aprobación institucional siguen fuera de esta entrega local.
