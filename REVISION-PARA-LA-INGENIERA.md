# Revisión integral — Policlínico San Vicente

Fecha: 15 de octubre de 2026.

## Resultado

Versión local preparada para revisión con la ingeniera y el policlínico. No está autorizada ni configurada todavía para publicación definitiva. Las pruebas técnicas no sustituyen la aprobación de contenido, la validación clínica ni las pruebas en el alojamiento real.

## Comprobaciones realizadas

| Área | Resultado |
|---|---|
| Compilación | TypeScript y Vite compilan correctamente. |
| Backend | 46 pruebas aprobadas: formularios, consentimiento, CSRF, límite de intentos, idempotencia, catálogo, migración, permisos, avisos y metadatos. |
| Navegación local | 56 rutas comprobadas, sin incidencias en ese conjunto. Incluye las fichas y destinos de los textos archivados. |
| Servicios | 21 fichas activas con contenido e imagen disponible. |
| Institución | 8 páginas institucionales activas comprobadas, además del archivo y biblioteca de recursos. |
| Laboratorio | 103 análisis en 11 áreas, conservando las aclaraciones de nombres ambiguos de origen. |
| Equipo | 4 profesionales publicados con imagen disponible. Los registros y la disponibilidad requieren confirmación institucional. |
| Archivo de origen | 20 textos íntegros, 136 recursos gráficos y 5 PDF, cotejados con las huellas del paquete recuperado. |
| Diseño y formularios | Revisión en 390, 768 y tamaños de escritorio, ambos temas. Búsqueda, selección de servicios, iconos, galerías y formularios comprobados. |
| Automatismos de laboratorio | Fotos cada 6000 ms, ciclo de cuatro imágenes sin miniaturas. Áreas en una fila automática con pausa al interactuar. |
| Recepción | Entrada restringida, consulta, filtros, seguimiento, responsable y búsqueda por código PSV. |
| Dependencias Python | Sin incompatibilidades detectadas por pip check. No es una comprobación en línea de todas las vulnerabilidades conocidas. |

`REVISION-INTEGRAL.json` contiene el detalle de rutas, fichas y recursos. La integridad del archivo de origen no demuestra por sí sola que cada texto esté editorialmente ubicado o actualizado de la manera definitiva.

## Correcciones encontradas durante esta revisión

1. **Búsqueda por comprobante:** recepción podía buscar contactos, pero no el código PSV entregado al visitante. Ahora lo admite, con una prueba de regresión.
2. **Avisos repetidos:** una instancia antigua de una solicitud podía no conocer que el aviso ya había sido enviado. Ahora se consulta el estado persistido antes de intentar enviarlo de nuevo. Esto evita repeticiones secuenciales; no constituye una cola transaccional con garantía de entrega única.
3. **Enlace antiguo de citas:** `/contacto/?solicitar=1` ahora abre el formulario al cargar el catálogo. Después se elimina el indicador de la URL para evitar reaperturas por recarga.
4. **Documentación y comprobaciones:** se actualizaron las referencias a correo, imágenes ilustrativas y pruebas de laboratorio tras sustituir las miniaturas por el pase automático.
5. **Pruebas de recorridos:** los envíos de empresa y domicilio y la edición por recepción se prueban sobre una copia de la base local, sin cambiar los registros originales.

## Recorrido sugerido para la presentación

1. Abrir Inicio: navegación, servicios, laboratorio, especialidades y clientes. Mostrar los dos temas y el tamaño móvil.
2. En Laboratorio, elegir distintas áreas, leer los ejemplos, esperar el cambio automático de fotografía y abrir el catálogo completo.
3. Buscar una especialidad y abrir su ficha. Revisar información, preguntas y coordinación de atención.
4. Enviar una solicitud de prueba y comprobar el código; aclarar que es una solicitud y no una cita confirmada ni un cobro.
5. Mostrar el formulario empresarial y el de atención a domicilio, con sus campos específicos.
6. Acceder a recepción con una cuenta autorizada, buscar una solicitud por código PSV y revisar responsable, estado y notas.
7. Abrir la administración técnica y mostrar la edición de contenidos. Usar cuentas con permisos distintos para recepción y contenido cuando el policlínico defina los responsables.
8. Revisar contacto, redes, galería y documentos. Confirmar datos y vigencias con el policlínico.
9. Mostrar los accesos a resultados existentes. La comprobación de credenciales y resultados privados debe hacerla el personal autorizado, sin incorporarlos a esta revisión.

## Fuentes y límites del cotejo

- Los textos y archivos conservados corresponden al paquete de recuperación de ambas webs. La revisión local verifica existencia, integridad y acceso; la revisión editorial definitiva requiere al responsable institucional.
- Se pudo consultar la portada pública de `saludocupacionalpsv.com`. La consulta de `policlinicosanvicente.com` agotó el tiempo de respuesta durante esta revisión; no se afirma que se haya vuelto a recorrer en vivo todo ese dominio.
- El archivo registra una URL que devolvía 404: `https://www.policlinicosanvicente.com/?page_id=2792`.
- No se recuperó el recurso `https://saludocupacionalpsv.com/assets/img/logo.png`. El proyecto dispone del logo oficial recuperado por otra ruta; esta referencia faltante no se sustituye silenciosamente en el inventario.
- El portal público `https://www.saludocupacionalpsv.com/login.php` muestra accesos de médicos, empresas y pacientes. La consulta de `consulta-online-psv.php` recibió una pantalla de verificación, por lo que no se certifica su funcionamiento desde este navegador automatizado. No se probaron credenciales ni expedientes médicos.
- Se mantienen temporalmente las dependencias a los portales anteriores, según el alcance vigente.

## Pendientes antes de publicar

| Pendiente | Qué falta | Responsable de validación |
|---|---|---|
| Contenido | Confirmar horarios, servicios disponibles, profesionales, registros, indicaciones, teléfonos y fotografías. Resolver contradicciones de las fuentes. | Policlínico |
| Documentos | Confirmar qué autorizaciones están vigentes y qué archivos deben conservarse como históricos. | Policlínico |
| Datos personales | Completar y revisar los textos legales y la política aplicable con los datos del policlínico. | Responsable institucional |
| Correo | Configurar proveedor SMTP, remitente y destinatarios; probar recepción real y fallos. El registro local ya funciona y el envío real sigue desactivado. | Responsable técnico y policlínico |
| Publicación | Elegir dominio y alojamiento; configurar servidor, HTTPS, archivos estáticos, PostgreSQL, secretos y orígenes permitidos. | Responsable técnico |
| Respaldos | Configurar respaldo, probar restauración y documentar reversión. | Responsable técnico |
| Buscadores | Establecer el dominio canónico y habilitar indexación cuando la versión pública esté revisada. Verificar metadatos y sitemap en ese entorno. | Responsable técnico |
| Portales clínicos | Confirmar accesos con personal autorizado y mantenerlos operativos durante esta etapa. | Responsable del sistema clínico |
| Aceptación | Recoger observaciones de la ingeniera y del policlínico y cerrar la conformidad de presentación y uso. | Ingeniera y policlínico |

## Configuración de seguridad

En local, `check --deploy` advierte sobre DEBUG y HTTPS porque se utiliza el servidor de desarrollo. En la comprobación con DEBUG desactivado se aplican redirección HTTPS, cookies seguras y HSTS; quedan dos advertencias sobre extender HSTS a todos los subdominios y precarga. No se activan sin conocer y validar la infraestructura del dominio completo. No se modificó el modo local para ocultar advertencias.

No se ha realizado una auditoría de penetración, una certificación de accesibilidad ni una prueba de rendimiento con tráfico real. Las verificaciones descritas se limitan al alcance observado.

## Abrir el proyecto y consultar la evidencia

Abrir esta carpeta en VS Code y ejecutar:

```powershell
.\INICIAR-SAN-VICENTE.cmd
```

La web local usa `http://127.0.0.1:8002/`. La cuenta local se genera en `backend/.local-access.txt`; las contraseñas, `.env`, la base y los archivos de revisión no deben subirse al repositorio. Las capturas están en `revision/`.

Comprobación reproducible: `backend/.venv/Scripts/python.exe tools/audit-review.py`, además de los comandos de pruebas y compilación del README.
