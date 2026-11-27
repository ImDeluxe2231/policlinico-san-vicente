# Renovación visual y distribución - 28 de octubre de 2026

Referencia estudiada: https://centromedicoamaya.pe/ (portada, organización por necesidades, servicios, empresas, contacto y resultados). Se adoptó la jerarquía de información y el uso de superficies claras; se conservan la marca, datos, imágenes y componentes de San Vicente.

## Implementación
- Navbar existente y selector de tema conservados, sin cambios de estructura.
- Inicio: portada; directorio de servicios; tarjetas de atención; ocho especialidades; áreas destacadas; carrusel; empresas; resultados; atención digital; institución; documentos; referencias; preguntas; contactos compactos.
- Las tarjetas existentes permanecen. Se agregó acceso directo a las ocho especialidades del catálogo.
- Modo claro con degradados de lavanda, azul, agua y arena; modo oscuro conservado con contraste ajustado.
- Tailwind v4 con prefijo `sv`, sin preflight, para componer las nuevas cuadrículas sin alterar navegación ni estilos heredados.
- Iconos representativos de Lucide con movimiento breve; transiciones al enfocar o pasar el cursor; preferencia de movimiento reducido respetada.
- Todos los contactos de citas/consultas siguen por WhatsApp o llamada, sin formularios. Se conserva el número empresarial.
- `visual-refresh.css` concentra los cambios visuales y se carga después de los ajustes de espaciado.

## Validación
Compilación TypeScript/Vite y revisión local de ocho rutas en escritorio, tablet y móvil, en ambos temas. Se comprueba la ausencia de formularios de consulta, desbordamientos y antiguos paneles grandes de contacto. Capturas de portada, especialidades, Nosotros y Laboratorio para revisión visual.


Comprobaciones adicionales completadas: 48 combinaciones de ruta/tamaño/tema; 63 rutas locales sin fallos tras seguir redirecciones canónicas; integridad de 20 textos originales, 136 recursos gráficos y 5 documentos. Catálogo de 21 servicios, 8 especialidades, 103 análisis y 4 profesionales preservado.

Se probaron el selector claro/oscuro, menú móvil, pestañas de servicios, modal sin formulario, enlaces de las ocho especialidades, teléfonos y WhatsApp empresarial, movimiento automático del carrusel de clientes y pausa al pasar el cursor. Modo claro por defecto también en dispositivos oscuros; solo se restaura el oscuro si el visitante lo eligió previamente.
