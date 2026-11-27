/** Textos del portal informativo; no describen sistemas clínicos internos no auditados. */
export type LegalSection = {
  title: string
  paragraphs?: string[]
  items?: string[]
}
type LegalDocument = {
  eyebrow: string
  title: string
  intro: string
  sections: LegalSection[]
  sources: { title: string; href: string }[]
}

export const legalIdentity = {
  name: 'Policlínico San Vicente - Cañete E.I.R.L.',
  ruc: '20552415621',
  address: 'Av. Mariscal Benavides N.° 138, San Vicente de Cañete, Lima, Perú',
  email: 'policlinicosanvicente@hotmail.com',
  whatsapp: '972 806 213',
  updated: '29 de octubre de 2026',
}

const dataLaw = { title: 'Ley N.° 29733 — Protección de Datos Personales', href: 'https://www.gob.pe/institucion/indecopi/normas-legales/3462259-ley-29733' }
const dataRules = { title: 'D.S. N.° 016-2024-JUS — Reglamento de la Ley N.° 29733', href: 'https://www.gob.pe/institucion/anpd/normas-legales/6554453-16-2024-jus' }
const healthLaw = { title: 'Ley N.° 26842 — Ley General de Salud', href: 'https://www.gob.pe/institucion/minsa/normas-legales/256661-26842' }
const patientRules = { title: 'Ley N.° 29414 y D.S. N.° 027-2015-SA — Derechos de las personas usuarias de los servicios de salud', href: 'https://www.gob.pe/institucion/minsa/normas-legales/997327-027-2015-sa' }
const consumerLaw = { title: 'Ley N.° 29571 — Código de Protección y Defensa del Consumidor', href: 'https://www.gob.pe/institucion/indecopi/normas-legales/1244218-29571' }
const workplaceLaw = { title: 'Ley N.° 29783 — Seguridad y Salud en el Trabajo', href: 'https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/462576-29783' }

export const legalContent: Record<string, LegalDocument> = {
  privacidad: {
    eyebrow: 'Tu información, con claridad',
    title: 'Política de privacidad',
    intro: 'Explicamos qué ocurre con tu información al navegar por el portal del Policlínico San Vicente, utilizar el asistente virtual o elegir nuestros canales de atención.',
    sections: [
      { title: 'Responsable y alcance', paragraphs: [
        `${legalIdentity.name}, RUC ${legalIdentity.ruc}, con dirección en ${legalIdentity.address}, es la entidad identificada en este portal. Puedes comunicarte sobre privacidad mediante ${legalIdentity.email}.`,
        'Esta política comprende el sitio informativo y la orientación hacia sus canales de contacto. Los procesos de atención médica, las historias clínicas y los portales de resultados tienen finalidades y condiciones específicas que deben informarse al paciente en el canal correspondiente.',
      ] },
      { title: 'Navegación sin registro', paragraphs: [
        'Puedes consultar servicios, especialidades, información institucional y contactos sin crear una cuenta. El sitio público no solicita completar formularios de citas, pagar por internet ni registrar información clínica. Los botones de atención te permiten elegir WhatsApp, una llamada o el correo institucional.',
        'Las solicitudes de páginas y archivos comunican información técnica, como dirección IP, navegador y recurso solicitado, a la infraestructura que las atiende. Esa información no debe utilizarse para deducir un diagnóstico ni para crear perfiles médicos de visitantes.',
      ] },
      { title: 'Información que decides proporcionar', items: [
        'Contacto directo: nombre, teléfono, correo y descripción general de la consulta que compartas voluntariamente con el equipo.',
        'Coordinación empresarial: datos de contacto laboral y requerimiento de la empresa. La cotización no exige publicar historias clínicas de trabajadores.',
        'Atención sanitaria: la identificación y la información clínica necesaria se solicitan en el proceso asistencial correspondiente, con el aviso y las condiciones que resulten aplicables.',
      ], paragraphs: ['Para una consulta inicial basta indicar el servicio de interés y un medio de respuesta. No compartas contraseñas, tarjetas de pago, imágenes de documentos ni resultados médicos en el chatbot.'] },
      { title: 'Finalidades del contacto', items: [
        'Responder preguntas sobre servicios y orientar al canal o área adecuada.',
        'Coordinar disponibilidad, indicaciones, cotizaciones y solicitudes de atención que tú inicies.',
        'Atender consultas sobre privacidad, incidencias y ejercicio de derechos.',
      ], paragraphs: ['Una consulta no autoriza por sí sola el envío de publicidad. Cualquier finalidad comercial adicional que requiera consentimiento debe presentarse por separado y permitir una negativa sin condicionar la atención solicitada.'] },
      { title: 'Consentimiento y datos de salud', paragraphs: [
        'El tratamiento debe contar con consentimiento cuando corresponda o con una excepción legal aplicable. Navegar, aceptar condiciones de uso o abrir WhatsApp no equivale a autorizar cualquier uso de información personal.',
        'Los datos de salud son sensibles. Su tratamiento está sujeto a confidencialidad, necesidad y a las reglas especiales de la Ley N.° 29733 y la legislación sanitaria. El consentimiento para datos sensibles debe constar por escrito cuando sea exigible; el consentimiento informado para un acto médico es un proceso distinto.',
      ] },
      { title: 'Cómo funciona Vicente, el asistente virtual', paragraphs: [
        'Vicente utiliza respuestas predefinidas en el navegador. La conversación se mantiene temporalmente mientras el componente está activo y puede reiniciarse al recargar la página. El chatbot no guarda mensajes en bases de datos, cookies, localStorage o sessionStorage ni los envía a un servicio externo de inteligencia artificial.',
        'Al elegir WhatsApp se prepara un mensaje general según el tema seleccionado. No se copia el historial del chat ni se añaden automáticamente datos clínicos. Tú revisas y envías el mensaje desde WhatsApp.',
      ] },
      { title: 'WhatsApp, enlaces y proveedores externos', paragraphs: [
        'Al pulsar un enlace a WhatsApp, una red social o un portal de resultados, continúas en un servicio con sus propias condiciones de privacidad. El policlínico debe limitar la información que comparta con proveedores a la finalidad autorizada y a las obligaciones aplicables.',
        'La página Contacto incluye un mapa de Google que se carga automáticamente al abrirla. Al cargarlo se establece una conexión con ese proveedor. Sus operaciones pueden comprender tratamiento fuera del Perú. Si una transferencia depende del policlínico, deben observarse las garantías y bases legales del flujo transfronterizo; un enlace externo no sustituye esas obligaciones.',
      ] },
      { title: 'Conservación y eliminación', paragraphs: [
        'Las consultas de contacto deben conservarse solo mientras sean necesarias para responder, realizar el seguimiento solicitado o atender responsabilidades aplicables. Al terminar esa necesidad, corresponde su eliminación o anonimización, salvo una obligación legítima de conservación.',
        'Los documentos asistenciales, contables y otros registros sujetos a norma se rigen por sus plazos específicos. No se promete la eliminación de una historia clínica cuando exista un deber legal de conservarla. Puedes solicitar información sobre el plazo o criterio aplicable a tus datos concretos.',
      ] },
      { title: 'Personas menores de edad y representantes', paragraphs: [
        'La coordinación de la atención de menores debe realizarse con la intervención del representante cuando corresponda, respetando las reglas especiales de protección y atención sanitaria. No utilices el asistente para compartir información de menores o de terceras personas.',
        'Antes de entregar información confidencial a un familiar, representante o empresa, debe comprobarse su identidad y la facultad que le permite acceder a ella.',
      ] },
      { title: 'Seguridad, derechos y consultas', paragraphs: [
        'El acceso a información personal debe limitarse a personas autorizadas y a su necesidad de atención. Si detectas una exposición indebida o recibes un mensaje sospechoso que menciona al policlínico, comunícalo por el correo institucional sin reenviar contraseñas ni información clínica innecesaria.',
        'Puedes ejercer tus derechos de información, acceso, rectificación, cancelación y oposición, así como revocar el consentimiento cuando corresponda. La página Protección de datos explica el procedimiento y los plazos. Los cambios de esta política se identificarán mediante su fecha de actualización y no crean autorizaciones retroactivas.',
      ] },
    ],
    sources: [dataLaw, dataRules, healthLaw, patientRules],
  },
  'terminos-condiciones': {
    eyebrow: 'Condiciones de uso del portal',
    title: 'Términos y condiciones',
    intro: 'Estas condiciones explican el alcance del sitio web, los canales de coordinación y los derechos que conservas como visitante y persona usuaria de los servicios de salud.',
    sections: [
      { title: 'Identificación y objeto del sitio', paragraphs: [
        `El portal presenta los servicios e información institucional de ${legalIdentity.name}, RUC ${legalIdentity.ruc}, ubicado en ${legalIdentity.address}. El correo de contacto es ${legalIdentity.email} y el WhatsApp de contacto es ${legalIdentity.whatsapp}.`,
        'Su finalidad es facilitar el conocimiento de especialidades, laboratorio, exámenes, odontología y salud ocupacional, así como el acceso a contactos y portales vinculados. La navegación pública no requiere una cuenta.',
      ] },
      { title: 'Información sanitaria y alcance de la orientación', paragraphs: [
        'Los textos, imágenes y respuestas del asistente ofrecen información general. No constituyen diagnóstico, prescripción ni valoración individual. Las indicaciones clínicas y la interpretación de resultados corresponden al profesional de salud que evalúe cada caso.',
        'El chat y los canales de coordinación publicados no son un servicio de emergencias ni garantizan respuesta inmediata. Ante una emergencia, busca atención presencial de urgencia sin esperar una respuesta por este portal.',
      ] },
      { title: 'Solicitud y confirmación de citas', paragraphs: [
        'Los botones “Reservar cita”, “Solicitar información” y similares conducen a medios de coordinación o a la información de contacto. El sitio no dispone de un formulario público que confirme automáticamente reservas.',
        'Pulsar un botón, abrir WhatsApp o enviar una consulta no confirma una cita, un pago ni un servicio contratado. El equipo debe indicar la disponibilidad, fecha, profesional, preparación y condiciones concretas antes de la atención. Las reprogramaciones o cancelaciones se coordinan por el mismo canal de atención.',
      ] },
      { title: 'Precios, cotizaciones y condiciones económicas', paragraphs: [
        'Solicita al equipo el precio total, alcance del servicio, condiciones de una promoción, medios de pago y emisión del comprobante que corresponda. Una cotización empresarial debe precisar las prestaciones incluidas y cualquier condición relevante antes de su aceptación.',
        'Este portal no establece penalidades automáticas, pagos no reembolsables ni descuentos no publicados. Las condiciones de cambios, devoluciones o reembolsos aplicables a una contratación deben informarse oportunamente y respetar los derechos del consumidor. Ningún texto del sitio habilita cobros no informados.',
      ] },
      { title: 'Disponibilidad e información publicada', paragraphs: [
        'La agenda de cada especialidad, preparación de exámenes y atención empresarial se coordinan con el policlínico. Los horarios generales no equivalen a disponibilidad permanente de todos los profesionales o procedimientos.',
        'Las imágenes ilustran el contenido correspondiente y no sustituyen la descripción de una prestación. La información sobre acreditaciones debe interpretarse junto con el documento, entidad emisora, alcance y vigencia mostrados. No debe presentarse un documento vencido como una acreditación vigente.',
      ] },
      { title: 'Resultados y accesos a otros sistemas', paragraphs: [
        'Los enlaces de resultados y salud ocupacional conducen a plataformas diferenciadas del portal informativo. Utiliza únicamente el acceso y las credenciales que el equipo te indique. No compartas claves ni intentes consultar información de otra persona.',
        'Un resultado no se entrega públicamente por el chatbot. Su acceso y comunicación requieren los controles de identidad, autorización y confidencialidad que correspondan. La publicación de un enlace no autoriza el acceso indiscriminado a información médica.',
      ] },
      { title: 'Salud ocupacional y empresas', paragraphs: [
        'La coordinación empresarial comprende la definición del requerimiento, número de personas, servicios, programación y condiciones de atención. Una cotización no sustituye la evaluación profesional ni garantiza por anticipado una aptitud médica.',
        'Los resultados individuales son confidenciales. La información que legalmente corresponda comunicar al empleador debe limitarse al alcance autorizado por la normativa de seguridad y salud en el trabajo; la relación comercial no da acceso general a historias clínicas.',
      ] },
      { title: 'Uso adecuado y propiedad intelectual', items: [
        'Utiliza los contactos de forma respetuosa y con información suficiente para la consulta que inicias.',
        'No suplantes identidades, distribuyas archivos maliciosos, eludas controles ni extraigas información privada.',
        'Los textos, marcas, imágenes y documentos conservan los derechos de sus respectivos titulares. Su publicación no concede autorización para reutilizarlos comercialmente ni para sugerir un respaldo institucional inexistente.',
      ] },
      { title: 'Privacidad y consentimiento', paragraphs: [
        'El uso de datos se explica en las páginas Privacidad, Cookies y Protección de datos. No se condiciona una consulta informativa a aceptar publicidad, y estos términos no reemplazan el consentimiento para tratamientos de datos que lo requieran.',
        'El consentimiento informado para una intervención sanitaria debe obtenerse en el proceso asistencial correspondiente. Leer el sitio o usar el chat no equivale a otorgarlo.',
      ] },
      { title: 'Derechos, consultas y reclamos', paragraphs: [
        'Conservas tus derechos a información adecuada, trato digno, intimidad y atención conforme a la normativa aplicable. Si necesitas presentar un reclamo, puedes pedir al equipo el mecanismo correspondiente y comunicarte por los contactos institucionales.',
        'El contacto con el policlínico no impide acudir a SUSALUD, Indecopi, la Autoridad Nacional de Protección de Datos Personales o la autoridad competente según el asunto. Estos términos no contienen una renuncia a derechos ni excluyen responsabilidades que la ley impone al proveedor o a los profesionales.',
      ] },
      { title: 'Actualizaciones y legislación aplicable', paragraphs: [
        'El sitio puede recibir ajustes de contenido y mantenimiento. Las modificaciones se comunicarán en esta página con una nueva fecha de actualización y no alteran retroactivamente las condiciones ya pactadas ni autorizan usos distintos de los datos.',
        'Se aplica la legislación peruana. La solución de controversias debe respetar las competencias de las autoridades y los mecanismos de protección del consumidor y de las personas usuarias de salud, sin imponer una renuncia a ellos.',
      ] },
    ],
    sources: [consumerLaw, healthLaw, patientRules, workplaceLaw, dataLaw, dataRules],
  },
  cookies: {
    eyebrow: 'Tecnologías y preferencias',
    title: 'Política de cookies y almacenamiento',
    intro: 'Identificamos las tecnologías que utiliza esta versión del portal, para qué sirven y cómo controlarlas. No todas son cookies: también existen preferencias guardadas directamente en tu navegador.',
    sections: [
      { title: 'Qué son y cómo se diferencian', paragraphs: [
        'Una cookie es información que un sitio guarda en el navegador y que puede acompañar solicitudes posteriores a ese dominio. localStorage guarda preferencias sin enviarlas automáticamente al servidor; sessionStorage conserva valores durante la sesión de la pestaña.',
        'Estas tecnologías no deben utilizarse para finalidades incompatibles con las informadas. Cuando impliquen tratamiento de datos personales, se aplica la Ley N.° 29733 y su reglamento, incluido el consentimiento cuando sea exigible.',
      ] },
      { title: 'Preferencia de modo claro u oscuro', paragraphs: [
        'La clave psv-theme se almacena en localStorage para recordar el modo visual que seleccionas. Contiene un valor de tema, no tu nombre, teléfono, diagnóstico ni historial del chat. Permanece hasta que la cambies o elimines los datos del sitio.',
        'Puedes cambiar el tema desde el botón del navbar. Si bloqueas este almacenamiento, el sitio continúa disponible y puede volver al modo claro al recargar.',
      ] },
      { title: 'Animación y transiciones entre páginas', paragraphs: [
        'La animación de navegación utiliza la clave psv-splash-handoff en sessionStorage para enlazar la salida y la entrada de la página seleccionada, evitando repetir la bienvenida completa. Contiene la dirección interna de destino y la hora de la transición, no datos clínicos ni mensajes del asistente. Su validez funcional es de 15 segundos y se elimina al abrir el documento siguiente; si no llega a consumirse, el almacenamiento de sesión termina con la pestaña conforme al comportamiento del navegador.',
      ] },
      { title: 'Registro de lectura de este aviso', paragraphs: [
        'Al pulsar “Entendido”, la clave psv-cookie-notice guarda en localStorage la versión del aviso y la fecha de lectura, durante un máximo de 180 días. Así evitamos mostrarlo en cada visita. No contiene mensajes del chat ni datos clínicos. Si borras los datos del sitio, cambia la versión del aviso o transcurre ese periodo, volverá a aparecer.',
        'Puedes abrirlo de nuevo desde “Aviso de cookies” en el pie de página. Pulsar “Entendido” solo cierra este aviso informativo: no autoriza publicidad, analítica adicional ni cualquier otro tratamiento opcional.',
      ] },
      { title: 'Cookies técnicas de áreas restringidas', paragraphs: [
        'El servidor dispone de mecanismos de protección de solicitudes y autenticación para las funciones que los requieren. csrftoken protege operaciones frente a solicitudes falsificadas; sessionid mantiene una sesión autenticada de administración. No son un historial del chatbot ni una identificación comercial del visitante.',
        'La navegación informativa no exige iniciar una sesión administrativa. Estas cookies solo resultan aplicables cuando se utilizan las funciones que las generan. La sesión administrativa tiene una duración máxima configurada de ocho horas y está configurada para finalizar al cerrar el navegador; la cookie CSRF utiliza el vencimiento técnico establecido por el servidor.',
      ] },
      { title: 'Qué no guarda Vicente', paragraphs: [
        'El asistente virtual no utiliza cookies, localStorage ni sessionStorage para guardar mensajes. Sus preguntas y respuestas permanecen en el estado temporal del componente. El mensaje de derivación a WhatsApp se prepara sin adjuntar la conversación.',
      ] },
      { title: 'Analítica, publicidad y redes sociales', paragraphs: [
        'Esta versión del portal no integra herramientas propias de publicidad comportamental, píxeles publicitarios ni Google Analytics. Los enlaces a redes sociales y WhatsApp no equivalen a una autorización para rastrear tu navegación.',
        'Si en una versión posterior se incorpora analítica no necesaria o publicidad, debe actualizarse este inventario y habilitarse el mecanismo de información y consentimiento que corresponda antes de activar ese tratamiento. Continuar navegando no se interpreta como una aceptación general de tecnologías opcionales.',
      ] },
      { title: 'Mapa de Google y páginas externas', paragraphs: [
        'El mapa integrado se carga automáticamente al abrir Contacto. Tu navegador se conecta con Google, que puede recibir datos técnicos y aplicar sus propias tecnologías y condiciones, según la configuración del navegador y de ese servicio. Puedes controlar las cookies de terceros y el contenido externo en los ajustes de privacidad de tu navegador.',
        'Los portales de resultados, WhatsApp y las redes sociales pueden utilizar cookies al abrir sus propias páginas. Su inventario, duración y controles corresponden a cada servicio; no se presentan como cookies propias de este portal.',
      ] },
      { title: 'Cómo administrar el almacenamiento', items: [
        'En la configuración del navegador, abre Privacidad o Seguridad y busca Cookies, Datos de sitios o Almacenamiento.',
        'Selecciona el dominio del policlínico y elimina sus datos para restablecer las preferencias de este sitio. En la versión local, el dominio es la dirección local que utilizas.',
        'Puedes bloquear cookies de terceros y controlar permisos por sitio. Las funciones de proveedores externos o áreas autenticadas pueden verse limitadas.',
      ], paragraphs: ['Eliminar el almacenamiento del sitio no elimina mensajes ya enviados por WhatsApp, correos electrónicos ni documentos de atención médica. Esos datos se administran en sus respectivos canales y mediante los derechos aplicables.'] },
      { title: 'Consultas y revisión del inventario', paragraphs: [
        `Para consultas sobre estas tecnologías, escribe a ${legalIdentity.email}. El inventario corresponde al código de esta versión; cualquier cambio en herramientas, proveedores o finalidades debe reflejarse en esta página.`,
      ] },
    ],
    sources: [dataLaw, dataRules],
  },
  'proteccion-datos': {
    eyebrow: 'Tus derechos sobre tus datos',
    title: 'Protección de datos personales',
    intro: 'Encuentra el canal para ejercer tus derechos y conoce las reglas de confidencialidad que deben observarse en la atención del Policlínico San Vicente.',
    sections: [
      { title: 'Entidad y canal para ejercer derechos', paragraphs: [
        `${legalIdentity.name}, RUC ${legalIdentity.ruc}. Dirección: ${legalIdentity.address}. Dirige las solicitudes sobre datos personales a ${legalIdentity.email}, con el asunto “Derechos sobre datos personales”. También puedes presentarlas en la sede, dirigidas a la administración.`,
        'Para orientación sobre el canal de presentación puedes escribir por WhatsApp al 972 806 213. No es necesario crear una cuenta en el sitio ni utilizar el chatbot para iniciar una solicitud.',
      ] },
      { title: 'Información, acceso, rectificación, cancelación y oposición', items: [
        'Información: conocer las condiciones del tratamiento de tus datos.',
        'Acceso: conocer qué datos tuyos se tratan y obtener la información que corresponda.',
        'Rectificación: solicitar la corrección o actualización de datos inexactos o incompletos.',
        'Cancelación: solicitar la supresión cuando proceda; puede haber deberes legales de conservación.',
        'Oposición: pedir el cese de un tratamiento en los supuestos previstos por ley.',
      ], paragraphs: ['También puedes revocar el consentimiento y solicitar portabilidad en los supuestos en que resulte aplicable. Revocar no invalida el tratamiento lícito previo ni elimina obligaciones legales de conservación.'] },
      { title: 'Cómo presentar tu solicitud', items: [
        'Indica tus nombres y apellidos, el derecho que deseas ejercer y una petición concreta.',
        'Señala el correo o medio por el que deseas recibir la respuesta y aporta los documentos de sustento que sean pertinentes.',
        'Acredita tu identidad y, si actúas por otra persona, la representación correspondiente. La comprobación debe limitarse a lo necesario para evitar entregar información a terceros.',
        'Si necesitas enviar documentos de identidad o información de salud, solicita previamente indicaciones sobre el canal adecuado. No los adjuntes al chatbot.',
      ], paragraphs: ['El ejercicio de estos derechos ante el responsable privado es gratuito. Si la solicitud requiere subsanación o información adicional, debe comunicarse conforme al procedimiento legal. Guarda una copia y la constancia de su presentación.'] },
      { title: 'Plazos de respuesta', paragraphs: [
        'El artículo 69 del Reglamento aprobado por D.S. N.° 016-2024-JUS prevé los siguientes máximos: información, 8 días; acceso, 20 días; rectificación, cancelación u oposición, 10 días. Su definición de días corresponde a días hábiles y el cómputo comienza al día siguiente de presentar la solicitud, sin perjuicio de las reglas de subsanación aplicables.',
        'La ampliación justificada, cuando proceda, debe comunicarse dentro del plazo inicial, puede efectuarse una sola vez y por un periodo igual como máximo. El plazo del derecho de información no es ampliable, conforme al artículo 71.',
      ] },
      { title: 'Confidencialidad clínica y laboral', paragraphs: [
        'La entrega de una historia clínica o un resultado requiere comprobar la identidad y la legitimidad del acceso. La coordinación de una cita por un familiar no lo autoriza automáticamente a recibir información clínica.',
        'En salud ocupacional, la información individual mantiene su carácter confidencial. La comunicación al empleador debe respetar la Ley N.° 29783 y el artículo 102 de su reglamento vigente; una empresa no recibe acceso general a los resultados personales por contratar una evaluación.',
      ] },
      { title: 'Finalidad, acceso y conservación', paragraphs: [
        'Cada tratamiento debe limitarse a una finalidad determinada y a los datos adecuados para ella. El personal y los proveedores deben acceder solo a lo que necesiten para cumplir su función, con deberes de confidencialidad y seguridad.',
        'La información asistencial sujeta a conservación legal no se elimina por una simple petición de borrar la navegación. La cancelación y sus límites deben explicarse al titular en una respuesta motivada. Las consultas de contacto, documentos clínicos y registros administrativos no deben confundirse en un único plazo genérico.',
      ] },
      { title: 'Proveedores y transferencias', paragraphs: [
        'Antes de comunicar datos a un proveedor o tercero deben determinarse el propósito, la base legal, las condiciones de acceso y las garantías exigibles. Los flujos fuera del país están sujetos a las reglas peruanas de protección de datos.',
        'WhatsApp, el correo y los portales vinculados son canales diferenciados. Esta web no envía automáticamente la conversación del asistente a ellos. Si necesitas información sobre destinatarios, bancos de datos o transferencias que afecten tus datos, solicítala por el canal de derechos.',
      ] },
      { title: 'Incidencias y comunicaciones sospechosas', paragraphs: [
        `Comunica cualquier exposición de datos o uso indebido al correo ${legalIdentity.email}, describiendo el hecho y un medio de respuesta. Evita incluir resultados completos, claves o documentos de otras personas.`,
        'Ante un incidente corresponde evaluar su alcance, contenerlo, documentarlo y efectuar las notificaciones a la autoridad y a las personas afectadas en los supuestos y plazos exigidos por la normativa. Esta página no sustituye la gestión del incidente ni acredita por sí sola controles o certificaciones.',
      ] },
      { title: 'Reclamación ante la autoridad', paragraphs: [
        'Si tu solicitud no es atendida dentro del plazo aplicable, se deniega o la respuesta no resulta satisfactoria, puedes solicitar tutela ante la Autoridad Nacional de Protección de Datos Personales. Conserva la solicitud previa, su constancia de recepción y la respuesta, si la hubiera.',
        'Esta vía no limita el acceso a los demás mecanismos de protección que reconozca la legislación peruana. Para cuestiones asistenciales o de consumo corresponden las autoridades competentes, según la naturaleza del asunto.',
      ] },
    ],
    sources: [dataLaw, dataRules, healthLaw, patientRules, workplaceLaw, { title: 'D.S. N.° 001-2021-TR — Modificación del artículo 102 sobre resultados médicos ocupacionales', href: 'https://busquedas.elperuano.pe/dispositivo/NL/1923867-3' }, { title: 'Autoridad Nacional de Protección de Datos Personales — Información y trámites', href: 'https://www.gob.pe/es/anpd' }],
  },
}
