# Policlínico San Vicente — nueva web

## Repositorio y ejecución

Este repositorio contiene el código del sitio, el chatbot Vicente, las imágenes y documentos públicos, el frontend React/TypeScript, el backend Django, las migraciones y los datos iniciales del catálogo.

```powershell
git clone https://github.com/ImDeluxe2231/policlinico-san-vicente.git
cd policlinico-san-vicente
.\INICIAR-SAN-VICENTE.cmd
```

El iniciador prepara la instalación local en Windows. Las credenciales administrativas se generan en cada equipo; no se incluyen contraseñas, archivos `.env`, bases de datos locales ni copias de seguridad en GitHub. Consulta `backend/.env.example` para configurar las variables de entorno.

Para compilar la versión de revisión estática destinada a Netlify:

```powershell
cd frontend
npm ci
npm run build:netlify
```

La configuración está en `netlify.toml` y el resultado se genera en `frontend/dist`. Se incluye una exportación del contenido público en `frontend/netlify-data/public-content.json`; no contiene las solicitudes privadas de atención. Netlify sirve la versión estática y los accesos a WhatsApp y sistemas externos. Las funciones de Django que registran solicitudes y el panel administrativo requieren un servidor de Python independiente. Subir este código a GitHub no despliega automáticamente ese backend.

Las carpetas `node_modules`, `.venv`, `dist`, los ZIP de despliegue y las capturas temporales se generan localmente y están excluidas del repositorio. Las secciones siguientes conservan la documentación de desarrollo y revisión del proyecto.

El diseño actual integra la estructura del ZIP aprobado con los tonos y degradados del proyecto. Consulta [INTEGRACION-DISENO-APROBADO.md](INTEGRACION-DISENO-APROBADO.md) para las páginas incorporadas, la conexión con Django, las comprobaciones y los puntos pendientes de validación. Las versiones visuales anteriores se mantienen documentadas como historial.

Los ajustes puntuales de espacios y distribución están descritos en [REVISION-DE-ESPACIADO.md](REVISION-DE-ESPACIADO.md).

Versión local con migración del contenido público recuperado de ambas webs. Proyecto independiente de Medyxia. La cobertura e integridad se describen en `VERSION-4.md`; las páginas de servicios y administración, en `VERSION-3.md`; la identidad visual, en `VERSION-2.md`. No modifica los sitios públicos actuales.

La renovación visual actual, la organización de las páginas y sus comprobaciones se describen en [DISENO-RENOVADO.md](DISENO-RENOVADO.md).

La revisión de las 21 páginas, los cambios editoriales y las confirmaciones institucionales pendientes están en [contenido/REVISION-EDITORIAL.md](contenido/REVISION-EDITORIAL.md), con su [matriz de revisión](contenido/MATRIZ-REVISION.csv).

Las optimizaciones de imágenes y carga de código, el respaldo local y la plantilla de publicación se describen en [RENDIMIENTO-Y-PUBLICACION.md](RENDIMIENTO-Y-PUBLICACION.md).

La edición con biblioteca de imágenes, los filtros de recepción, el diagnóstico de configuración y las tareas pendientes del entorno real se explican en [GUIA-DE-ADMINISTRACION.md](GUIA-DE-ADMINISTRACION.md).

La identidad azul índigo y dorado, los ocho bloques del inicio y sus componentes comunes están documentados en [diseno/GUIA-DE-DISENO.md](diseno/GUIA-DE-DISENO.md). La muestra interactiva está en [diseno/guia-visual.html](diseno/guia-visual.html).

## Iniciar en Windows

Requisitos: Python 3.11 o superior y Node.js 22.12 o superior, instalados y disponibles en la terminal. Abrir esta carpeta en VS Code y ejecutar:

```powershell
.\INICIAR-SAN-VICENTE.cmd
```

El iniciador crea el entorno virtual, instala las dependencias que falten, compila el frontend, aplica las migraciones y prepara el catálogo. Después inicia Django en http://127.0.0.1:8002/. Mantener la terminal abierta. Detener con Ctrl+C.

El acceso administrativo de revisión se genera con una contraseña aleatoria en `backend/.local-access.txt`. Ese archivo, la base de datos y `.env` son locales y no deben compartirse en GitHub. Se puede crear otra cuenta con `backend\.venv\Scripts\python.exe backend\manage.py createsuperuser`.

## Alcance de esta entrega

- Inicio adaptable a móvil, navegación, carrusel con pausa y presentación de servicios.
- Modo claro y oscuro con preferencia guardada, paleta azul y turquesa, y movimiento que respeta las preferencias de accesibilidad.
- Laboratorio por áreas, equipo médico, galería filtrable y ampliable, recorrido de atención y biblioteca de documentos históricos.
- Catálogo y directorio de especialidades obtenidos del backend.
- Directorios y páginas propias de servicios y especialidades, con formulario contextual y preguntas frecuentes.
- Buscador del catálogo de análisis clínicos por nombre y área.
- Gestión de páginas, preguntas frecuentes, análisis y perfiles médicos desde la administración.
- Recepción con búsqueda, filtros, paginación y asignación de responsables a las solicitudes.
- Páginas institucionales, misión y visión, equipo con registros publicados, galería ampliada y referencias de clientes.
- Archivo íntegro de las 20 URL recuperadas, biblioteca de 136 recursos gráficos y los 5 PDF conservados.
- Contacto general y campos de coordinación de atención a domicilio; redirecciones de rutas antiguas.
- Solicitud de cita o información para empresas, con validación en servidor, consentimiento, protección CSRF, límite de intentos e identificación de envíos repetidos.
- Registro real en SQLite local. El portal `/gestion/` muestra las solicitudes a usuarios autorizados; `/admin/` permite cambiar estado, notas y catálogo.
- Accesos a los sistemas externos existentes del policlínico. No se importan credenciales, pacientes ni resultados médicos.
- Animación inicial de dos segundos, desactivada al reducir movimiento y mostrada una vez por sesión.

La solicitud **no confirma una cita** ni cobra. Los avisos internos por correo están implementados, pero permanecen desactivados hasta configurar el proveedor SMTP; su estado se consulta en administración. La validación de formato de teléfono y correo no verifica la propiedad de la cuenta ni que el número use WhatsApp.

## Tecnología

React, TypeScript, Vite, Tailwind CSS y Lucide para la presentación; Python y Django para API, validación y administración. SQLite para revisión local. Configuración disponible para PostgreSQL mediante variables de entorno.

## Desarrollo y comprobaciones

```powershell
cd frontend
npm run build
cd ..\backend
.\.venv\Scripts\python.exe manage.py test
.\.venv\Scripts\python.exe manage.py check
```

Para edición con recarga: iniciar Django y, en otra terminal dentro de `frontend`, ejecutar `npm run dev`. Vite usa el puerto 5175 y redirige la API al 8002.

## Información y recursos

Las fotografías institucionales y de profesionales proceden de la extracción de los dos sitios originales. Las imágenes ilustrativas de apoyo creadas para el diseño están en `frontend/public/images/apoyo`, con versiones WebP y originales PNG; no representan personal o instalaciones adicionales del policlínico. `FUENTES-IMAGENES.json` conserva su procedencia. Los originales están en la carpeta de extracción del proyecto; `tools/prepare_assets.py` permite copiarlos de nuevo. El catálogo inicial conserva una URL de origen por servicio y no reemplaza cambios posteriores del administrador.

Los textos de presentación se reorganizaron para esta propuesta sin incorporar estadísticas ni horarios sin confirmar. Revisar con el policlínico teléfonos, disponibilidad, descripciones y autorizaciones de uso de fotografías antes de publicar.

## Revisión para la ingeniera

Consultar `REVISION-PARA-LA-INGENIERA.md` para el resultado, el recorrido de presentación y los pendientes. `REVISION-INTEGRAL.json` contiene la comprobación reproducible de rutas y recursos locales.

## Pendientes de publicación

Revisión de los textos y el catálogo con el policlínico; confirmación de disponibilidad y fotografías originales del equipo médico; contenidos legales institucionales; optimización de imágenes; pruebas con usuarios; configuración y prueba real del proveedor de correo; accesibilidad y revisión de seguridad para producción. La incorporación de servicios publicados anteriormente no sustituye la confirmación de su disponibilidad actual.

Esta versión usa `noindex, nofollow` y el servidor de desarrollo. Antes de publicar se requiere configurar dominio, HTTPS, alojamiento, PostgreSQL, copias de seguridad, entrega de correo, permisos de personal y configuración de producción. No utilizar datos clínicos reales en esta revisión.
