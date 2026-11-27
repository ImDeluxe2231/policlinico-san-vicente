# Reestructuración del inicio — 29 de octubre de 2026

## Auditoría y alcance

Se inspeccionaron Home.tsx, SitePages.tsx, SiteFooter.tsx, Root.tsx, router.tsx, serviceCatalog.ts, InstitutionPages.tsx, useTheme.ts, MedicalChatbot.tsx, la configuración de Vite/Tailwind y las hojas de estilos aplicadas al sitio.

React 19, TypeScript, Vite 8 y Tailwind 4 ya estaban instalados. No se agregaron dependencias ni se modificaron endpoints, modelos, bases de datos o páginas internas. La navegación y el footer conservan sus componentes. El chatbot informativo conserva su lógica local y la configuración de WhatsApp.

Tokens institucionales reutilizados: navy #17154f, blue #272493, blue-bright #4243bc, cyan #008796, cyan-soft #e5f5f4, gold #ba944b, surface #f6f7fc; sus variantes oscuras siguen en integration.css. Tipografía Segoe UI/Arial. Los nuevos estilos están limitados a `.home-organized`.

## Mapa de conservación, verificado antes de retirar bloques

| Bloque anterior | Decisión | Acceso conservado / destino |
| --- | --- | --- |
| Directorio y tarjetas Para ti | Un único directorio de cuatro categorías con fotos existentes | /servicios/especialidades, /servicios/laboratorio-clinico, /servicios/diagnostico, /servicios/odontologia |
| Pestaña Empresas | Síntesis empresarial con beneficios, cotización y enlace a programas | /salud-ocupacional; WhatsApp empresarial 972 806 213 |
| Pestaña En casa | Acceso específico debajo del directorio | /servicios/atencion-domicilio: toma de muestras, radiografía y consulta en línea |
| Tres áreas con listados extensos | Tres pilares compactos sin repetir fotografías ni catálogo | /servicios/salud-asistencial, /salud-ocupacional, /servicios/laboratorio-clinico |
| Carrusel de servicios destacados | Retirado del Home por reiterar áreas ya enlazadas | Los mismos directorios y programas; ecografía en /servicios/examenes-medicos/ecografia-6d y catálogo de diagnóstico |
| Resultados y consulta online en bloques grandes independientes | Dos tarjetas bajo Tu atención, también en línea | /resultados/ y consulta-online-psv.php; el acceso alternativo resultados.php también se mantiene |
| Barras de progreso de resultados | Retiradas: no representaban métricas verificadas | Certificados, estadísticas y seguimiento se explican sin porcentajes; detalle ocupacional permanece en su página |
| Historia, misión y visión en el inicio | Síntesis institucional con dos atributos | /nosotros; equipo en /equipo-medico/ |
| Documentos de gestión con gran fotografía | Acceso breve integrado en la presentación institucional | /documentos: biblioteca, categorías y archivos existentes |
| Franja repetida de dirección, horarios, correo y redes | Dirección, horario y correo integrados en FAQ/contacto; redes en footer | /contacto; enlaces sociales del footer sin cambios |
| Clientes | Carrusel existente proporcionado y enfocable | Los quince logotipos reales permanecen; pausa por hover/foco y sin animación con movimiento reducido |
| FAQ y contacto | Conservados con cuatro categorías y veinte respuestas | Acordeones, navegación por teclado y contactos médico, central y empresarial |

Los textos originales y recursos también permanecen en el archivo institucional existente; no se borraron registros ni archivos. El inventario posterior mantiene 21 páginas de servicios, 8 institucionales, 20 textos archivados, 136 imágenes originales, 5 documentos, 103 análisis y 4 profesionales.

## Orden final

1. Hero institucional y accesos rápidos.
2. Directorio único y acceso a atención a domicilio.
3. Tres pilares de atención.
4. Salud ocupacional para empresas.
5. Consulta online y resultados digitales.
6. Institución, equipo y acceso a documentos/acreditaciones.
7. Empresas y logotipos.
8. Preguntas frecuentes y contacto.
9. Footer institucional.

## Archivos y mejoras

- `frontend/src/approved/Home.tsx`: reorganización, síntesis de contenidos, enlaces e imágenes diferidas. Se retiran estado, temporizador y modal de selección sin disparador; este último conservaba textos obsoletos de solicitudes registradas. No se elimina una función accesible.
- `frontend/src/approved/home-organization.css`: alineación de contenedores, proporciones por sección, tarjetas de igual estructura, puntos de adaptación, foco visible y movimiento reducido. Sin reducciones indiscriminadas de todos los espacios del sitio.
- `tools/review-home-organization.cjs`: validación reproducible del nuevo Home.

La imagen principal mantiene la fotografía real y recibe prioridad de carga y dimensiones. Las imágenes secundarias conservadas se cargan de forma diferida. El banner rotativo redundante deja de ejecutar su temporizador y se retira código sin uso.

Se corrigió el enlace roto `#equipo`: ahora lleva a la página real del equipo. El acceso principal a resultados conduce a la página que explica los portales; el enlace alternativo publicado se conserva en la tarjeta digital. No se ofrece confirmación de citas ni formularios nuevos.

## Pruebas

- `npm run build --prefix frontend`: TypeScript y compilación Vite correctos.
- `node tools/review-home-organization.cjs`: cinco tamaños (1365×768, 1024×768, 768×1024, 390×844, 360×640) en ambos temas; sin desbordamiento horizontal, con todas las imágenes cargadas, cuatro categorías de servicios, tres pilares, dos tarjetas digitales y anclas internas existentes. También FAQ, menú móvil, apertura de chatbot y pausa del carrusel por foco/hover.
- `backend/.venv/Scripts/python.exe tools/audit-review.py`: 62 rutas revisadas, sin hallazgos y con inventario institucional conservado.
- Inspección visual de capturas de escritorio y móvil en `revision/home-organized-*.png` y `revision/home-digital-*.png`.

## Límites de la comprobación

Las pruebas usan el navegador automatizado y el puente local de Django para el código compilado. Se comprueban los destinos externos configurados; no se inicia sesión, envían mensajes ni se certifica disponibilidad de plataformas ajenas. Las comprobaciones de accesibilidad son específicas, no una certificación completa WCAG. No se publicó ni se modificó el backend.
