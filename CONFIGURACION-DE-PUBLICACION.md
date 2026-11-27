# Configuración pendiente antes de publicar

## Correo

Copiar los nombres de variables de backend/.env.example al archivo local backend/.env y completar los datos del proveedor. No subir credenciales al repositorio.

- SUBMISSION_NOTIFICATION_TO: buzón interno autorizado que recibirá los avisos.
- DEFAULT_FROM_EMAIL: remitente permitido por el proveedor.
- EMAIL_HOST, EMAIL_PORT, EMAIL_HOST_USER y EMAIL_HOST_PASSWORD: conexión del proveedor.
- EMAIL_USE_TLS y EMAIL_USE_SSL: elegir el mecanismo indicado por el proveedor; no activar ambos simultáneamente.
- SUBMISSION_NOTIFICATIONS_ENABLED: activar solamente después de completar y probar la configuración.

Comprobar una solicitud desde el sitio y revisar su estado en gestión. Un fallo de correo no elimina la solicitud. El reintento está disponible en Administración → Solicitudes, seleccionando los registros pendientes o fallidos.

## Dominio e indexación

Completar PUBLIC_SITE_URL con el origen HTTPS del dominio definitivo, sin rutas. Activar PUBLIC_INDEXING_ENABLED únicamente al publicar la versión revisada. Configurar DJANGO_ALLOWED_HOSTS y DJANGO_CSRF_ORIGINS para ese entorno. El sitio local mantiene la indexación desactivada.

Comprobar inicio, páginas interiores, canonical, robots.txt y sitemap.xml en el dominio definitivo. La indexación por un buscador no es inmediata ni está garantizada por estas configuraciones.

## Infraestructura

Preparar servidor WSGI/ASGI, HTTPS y entrega de /assets/, /images/, /documents/ y /static/. Configurar PostgreSQL y ejecutar las migraciones y collectstatic en el entorno de publicación. No utilizar runserver como servidor público.

La plantilla `deploy/nginx.conf.example` separa recursos estáticos y aplicación, incorpora compresión para texto y distingue la caché de archivos con hash de la de imágenes y documentos. Reemplazar el dominio de ejemplo, las rutas y los certificados; comprobar con `nginx -t` antes de activar. El backend debe escuchar solo en la interfaz local o red privada del proxy. Con esta topología, establecer `DJANGO_TRUST_PROXY=true` únicamente si el proxy sobrescribe `X-Forwarded-Proto` y el backend no es accesible directamente desde Internet. En local permanece desactivado.

En el entorno de pruebas ejecutar `python manage.py check --deploy`, probar HTTPS, autenticación, formularios y recursos. La plantilla no instala un servidor, no activa DNS ni configura correo. Estas acciones requieren el dominio, proveedor y credenciales del entorno elegido.

Configurar respaldo de la base de datos y de los recursos; probar una restauración. Preparar reversión antes de modificar DNS y preservar los accesos a los sistemas clínicos anteriores durante esta etapa.

Para SQLite local, desde la raíz ejecutar `backend\.venv\Scripts\python.exe tools\backup_local.py`. Genera una copia consistente en `backend/local-backups/`, comprueba su integridad y la restaura en memoria para comprobar que puede abrirse, sin sobrescribir la base de trabajo. Las copias contienen datos privados y están excluidas de Git. Este mecanismo local no configura una política de respaldos remotos de PostgreSQL ni sustituye el respaldo de archivos, las retenciones y una restauración completa del servidor.

## Contenido y documentos institucionales

Confirmar con el policlínico la razón social responsable del sitio, identificación fiscal, domicilio, canal de atención de datos personales, finalidades, conservación y proveedores. Revisar y publicar la política de privacidad y los demás textos que correspondan. Los datos legales de Medyxia no sustituyen los del policlínico.

Validar horarios, vigencia de documentos, credenciales profesionales, indicaciones de preparación y autorización de fotografías. La revisión técnica de integridad no valida la exactitud clínica ni la vigencia de las acreditaciones.

## Entrega

Capacitar al equipo para registrar seguimiento, asignar responsables, gestionar estados y editar contenido con los permisos adecuados. Establecer responsables de soporte, contenido, respaldos y revisión periódica.
