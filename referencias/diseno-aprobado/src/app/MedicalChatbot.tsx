import { FormEvent, ReactNode, useEffect, useRef, useState } from "react"

type Message = {
  id: number
  sender: "bot" | "user"
  text: string
}

type ChatIconName = "arrow" | "briefcase" | "calendar" | "close" | "location" | "mail" | "phone" | "robot" | "send" | "stethoscope"

const chatIconPaths: Record<ChatIconName, ReactNode> = {
  arrow: <path d="m9 18 6-6-6-6" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L9 10.8a16 16 0 0 0 4.2 4.2l1.2-1.2a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  ),
  robot: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="4" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2M8 13h.01M16 13h.01M9 17h6M2 12h2M20 12h2" />
      <path d="M12 2v2" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M6 3v6a4 4 0 0 0 8 0V3M4 3h4M12 3h4M10 13v2a5 5 0 0 0 10 0v-1" />
      <circle cx="20" cy="12" r="2" />
    </>
  ),
}

function ChatIcon({ name, size = 20 }: { name: ChatIconName size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {chatIconPaths[name]}
    </svg>
  )
}

const initialMessages: Message[] = [
  {
    id: 1,
    sender: "bot",
    text: "¡Hola! Soy Vicente, el asistente virtual del Policlínico San Vicente.",
  },
  {
    id: 2,
    sender: "bot",
    text: "Puedo orientarte sobre citas, servicios, horarios, resultados y salud ocupacional. ¿En qué puedo ayudarte?",
  },
]

const quickOptions: {
  label: string
  icon: ChatIconName
  response: string
  contact?: boolean
}[] = [
  {
    label: "¿Cómo puedo reservar una cita?",
    icon: "calendar",
    response:
      "Puedes solicitar tu cita desde el formulario de esta página o comunicarte al 922 713 812. Indica la especialidad o servicio que necesitas y nuestro equipo confirmará el profesional disponible, la fecha, el horario y cualquier preparación previa.",
  },
  {
    label: "¿Qué especialidades médicas atienden?",
    icon: "stethoscope",
    response:
      "Brindamos atención en medicina general, ginecología y obstetricia, cardiología, neurología, psiquiatría, psicología, traumatología y medicina interna. La disponibilidad de cada profesional puede variar, por eso recomendamos confirmar el horario antes de acudir.",
  },
  {
    label: "¿Qué análisis realizan y debo ir en ayunas?",
    icon: "stethoscope",
    response:
      "El laboratorio realiza pruebas de hematología, bioquímica, inmunología, microbiología, hormonas, perfiles clínicos y marcadores. El ayuno y la preparación dependen del análisis solicitado; antes de acudir, comparte tu orden médica para recibir indicaciones exactas.",
  },
  {
    label: "¿Ofrecen atención o toma de muestras a domicilio?",
    icon: "location",
    response:
      "Sí. Se puede coordinar toma de muestras de laboratorio y algunos servicios seleccionados a domicilio. La cobertura, preparación, costo y horario se confirman previamente según tu ubicación y el tipo de atención requerida.",
  },
  {
    label: "¿Cómo puedo consultar mis resultados en línea?",
    icon: "arrow",
    response:
      "Los resultados habilitados digitalmente se consultan desde el módulo de resultados del policlínico con los datos proporcionados durante la atención. Si no recuerdas tu acceso o el informe aún no aparece, solicita orientación al 922 713 812.",
  },
  {
    label: "¿Realizan ecografías, radiografías y otros exámenes?",
    icon: "stethoscope",
    response:
      "Sí. Contamos con ecografía color 6D, radiografía digital, electrocardiograma, audiometría, espirometría y otras evaluaciones complementarias. Confirma previamente si el estudio requiere orden médica, ayuno, vejiga llena u otra preparación.",
  },
  {
    label: "¿Qué tratamientos ofrece el consultorio dental?",
    icon: "stethoscope",
    response:
      "El área de odontología brinda extracciones, restauraciones, prótesis, puentes fijos de porcelana, ortodoncia, endodoncia, blanqueamiento y profilaxis. Primero se realiza una evaluación para definir el tratamiento y presupuesto adecuado.",
  },
  {
    label: "¿Puedo recibir una consulta médica en línea?",
    icon: "phone",
    response:
      "El policlínico ofrece consultas en línea sujetas a coordinación y disponibilidad del profesional. Este canal es útil para orientación y seguimiento, aunque el médico puede indicar una evaluación presencial si necesita examen físico o pruebas adicionales.",
  },
  {
    label: "¿Dónde están ubicados y cuál es el horario?",
    icon: "location",
    response:
      "La sede se encuentra en Av. Mariscal Benavides N.° 138, San Vicente de Cañete, Lima. Se informa atención de lunes a domingo desde las 7:00 a. m.; el horario de cierre y la disponibilidad de cada servicio deben confirmarse antes de la visita.",
  },
  {
    label: "¿Cómo solicito una cotización de salud ocupacional?",
    icon: "briefcase",
    response:
      "Para empresas ofrecemos exámenes de ingreso, periódicos y de retiro, pruebas funcionales, laboratorio ocupacional, certificados digitalizados y gestión de resultados. Comunícate al 972 806 213 indicando empresa, cantidad de trabajadores y protocolo requerido.",
  },
  {
    label: "¿Dónde puedo revisar sus acreditaciones?",
    icon: "briefcase",
    response:
      "En la sección Documentos encontrarás información de acreditaciones DIGESA y DIRESA, registros, homologaciones y documentos municipales disponibles. Para procesos de contratación o auditoría, solicita al policlínico la copia vigente correspondiente.",
  },
  {
    label: "¿Cómo consulto precios y formas de pago?",
    icon: "mail",
    response:
      "Los precios dependen de la especialidad, examen, tratamiento o protocolo solicitado. Para recibir una cotización correcta, indica el servicio exacto y si cuentas con una orden médica. Nuestro equipo también podrá informarte las formas de pago disponibles.",
  },
  {
    label: "¿El policlínico atiende emergencias?",
    icon: "phone",
    response:
      "Este sitio no informa un servicio de emergencia permanente. Si presentas dolor intenso, dificultad para respirar, pérdida de conciencia, sangrado abundante u otro signo de alarma, acude inmediatamente al servicio de emergencia más cercano o contacta a los servicios de emergencia de tu localidad.",
  },
  {
    label: "Necesito orientación personalizada",
    icon: "phone",
    response:
      "Claro. Déjame tu nombre, correo, teléfono y consulta para preparar un mensaje directo a nuestro equipo por WhatsApp o correo electrónico.",
    contact: true,
  },
]

function findReply(question: string) {
  const text = question.toLowerCase()

  if (/(cita|reserv|agenda)/.test(text)) {
    return quickOptions[0].response
  }
  if (/(especialidad|médico|medico|doctor)/.test(text)) {
    return quickOptions[1].response
  }
  if (/(laboratorio|análisis|analisis|ayuno|muestra)/.test(text)) {
    return quickOptions[2].response
  }
  if (/(domicilio|casa|in house)/.test(text)) {
    return quickOptions[3].response
  }
  if (/(resultado|informe|acceso)/.test(text)) {
    return quickOptions[4].response
  }
  if (/(ecograf|radiograf|electrocard|audiometr|espirometr)/.test(text)) {
    return quickOptions[5].response
  }
  if (/(odont|dental|diente|prótesis|protesis|ortodon)/.test(text)) {
    return quickOptions[6].response
  }
  if (/(online|línea|linea|virtual|videollamada)/.test(text)) {
    return quickOptions[7].response
  }
  if (/(horario|hora|direcci|ubic|donde|dónde|sede)/.test(text)) {
    return quickOptions[8].response
  }
  if (/(ocupacional|empresa|trabajador|cotiza)/.test(text)) {
    return quickOptions[9].response
  }
  if (/(acredit|digesa|diresa|documento|homolog)/.test(text)) {
    return quickOptions[10].response
  }
  if (/(precio|costo|pago|tarifa|cuánto|cuanto)/.test(text)) {
    return quickOptions[11].response
  }
  if (/(emergencia|urgencia|grave|sangrado|respirar)/.test(text)) {
    return quickOptions[12].response
  }
  if (/(telefono|teléfono|whatsapp|correo|asesor|persona)/.test(text)) {
    return quickOptions[13].response
  }
  return "No tengo una respuesta precisa para esa consulta. Puedo ayudarte a contactar directamente con nuestro equipo por WhatsApp o correo."
}

export default function MedicalChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [typing, setTyping] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [ended, setEnded] = useState(false)
  const [showOptions, setShowOptions] = useState(true)
  const bodyRef = useRef<HTMLDivElement>(null)
  const replyTimer = useRef<number | null>(null)
  const followupTimer = useRef<number | null>(null)

  const addMessage = (sender: Message["sender"], text: string) => {
    setMessages((current) => [
      ...current,
      { id: Date.now() + Math.random(), sender, text },
    ])
  }

  const answer = (
    text: string,
    showContact = false,
    offerAnotherQuestion = true,
  ) => {
    setTyping(true)
    if (replyTimer.current) window.clearTimeout(replyTimer.current)
    if (followupTimer.current) window.clearTimeout(followupTimer.current)
    replyTimer.current = window.setTimeout(() => {
      addMessage("bot", text)
      setTyping(false)
      if (showContact) {
        setContactOpen(true)
        return
      }
      if (offerAnotherQuestion) {
        followupTimer.current = window.setTimeout(() => {
          addMessage(
            "bot",
            "¿Tienes alguna otra pregunta o consulta? Elige una opción y con gusto seguiré ayudándote.",
          )
          setShowOptions(true)
        }, 900)
      }
    }, 550)
  }

  const chooseOption = (option: typeof quickOptions[number]) => {
    setShowOptions(false)
    addMessage("user", option.label)
    answer(option.response, option.contact)
  }

  const sendQuestion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const question = String(data.get("question") ?? "").trim()
    if (!question) return

    setShowOptions(false)
    addMessage("user", question)
    const reply = findReply(question)
    const needsContact = reply.startsWith("No tengo")
    answer(reply, needsContact)
    form.reset()
  }

  const sendContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "")
    const email = String(data.get("email") ?? "")
    const phone = String(data.get("phone") ?? "")
    const question = String(data.get("contact-question") ?? "")
    const channel = String(data.get("channel") ?? "whatsapp")
    const message = [
      "Hola, contacté desde el asistente virtual del Policlínico San Vicente.",
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Teléfono: ${phone}`,
      `Consulta: ${question}`,
    ].join("\n")

    if (channel === "email") {
      window.location.href = `mailto:policlinicosanvicente@hotmail.com?subject=${encodeURIComponent("Consulta desde el asistente virtual")}&body=${encodeURIComponent(message)}`
    } else {
      window.open(
        `https://wa.me/51922713812?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      )
    }

    setContactOpen(false)
    setShowOptions(false)
    addMessage("user", "He preparado mis datos para contactar con un asesor.")
    answer(
      `Gracias, ${name}. Se abrió ${
        channel === "email" ? "tu correo" : "WhatsApp"
      } con tu consulta preparada. Nuestro equipo estará encantado de ayudarte.`,
    )
  }

  const endConversation = () => {
    setContactOpen(false)
    setEnded(true)
    setShowOptions(false)
    addMessage("user", "Finalizar conversación")
    answer(
      "Gracias por conversar conmigo. Ha sido un gusto orientarte. Policlínico San Vicente está siempre para cuidar de ti. ¡Que tengas un excelente día!",
      false,
      false,
    )
  }

  const restartConversation = () => {
    setMessages(initialMessages)
    setContactOpen(false)
    setEnded(false)
    setTyping(false)
    setShowOptions(true)
  }

  useEffect(() => {
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "smooth",
    })
  }, [messages, typing, contactOpen, open])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      window.removeEventListener("keydown", closeOnEscape)
      if (replyTimer.current) window.clearTimeout(replyTimer.current)
      if (followupTimer.current) window.clearTimeout(followupTimer.current)
    }
  }, [])

  return (
    <div className={`medical-chatbot ${open ? "is-open" : ""}`}>
      {open && (
        <section
          className="chatbot-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="chatbot-title"
        >
          <header className="chatbot-header">
            <div className="chatbot-avatar" aria-hidden="true">
              <ChatIcon name="robot" size={27} />
              <span>+</span>
            </div>
            <div>
              <h2 id="chatbot-title">Asistente San Vicente</h2>
              <span>
                <i />
                Orientación virtual disponible
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente virtual"
            >
              <ChatIcon name="close" size={19} />
            </button>
          </header>

          <div className="chatbot-body" ref={bodyRef} aria-live="polite">
            <div className="chatbot-date">Hoy</div>
            {messages.map((message) => (
              <div
                className={`chatbot-message ${message.sender}`}
                key={message.id}
              >
                {message.sender === "bot" && (
                  <span className="chatbot-message-avatar">
                    <ChatIcon name="robot" size={15} />
                  </span>
                )}
                <p>{message.text}</p>
              </div>
            ))}
            {typing && (
              <div className="chatbot-message bot chatbot-typing">
                <span className="chatbot-message-avatar">
                  <ChatIcon name="robot" size={15} />
                </span>
                <p>
                  <i />
                  <i />
                  <i />
                </p>
              </div>
            )}

            {!ended && !contactOpen && showOptions && !typing && (
              <div className="chatbot-options">
                <div className="chatbot-options-heading">
                  <small>Consultas frecuentes</small>
                  <strong>¿Qué deseas consultar?</strong>
                </div>
                <div>
                  {quickOptions.map((option) => (
                    <button
                      type="button"
                      onClick={() => chooseOption(option)}
                      key={option.label}
                    >
                      <ChatIcon name={option.icon} size={17} />
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {contactOpen && !ended && (
              <form className="chatbot-contact-form" onSubmit={sendContact}>
                <div>
                  <small>Contacto directo</small>
                  <strong>Déjanos tus datos</strong>
                  <p>
                    Prepararemos tu consulta para enviarla por el canal que
                    prefieras.
                  </p>
                </div>
                <input required name="name" placeholder="Nombre y apellidos" />
                <div className="chatbot-contact-row">
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Correo electrónico"
                  />
                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="Teléfono"
                  />
                </div>
                <textarea
                  required
                  name="contact-question"
                  rows={3}
                  placeholder="Escribe tu consulta"
                />
                <select name="channel" defaultValue="whatsapp">
                  <option value="whatsapp">Enviar por WhatsApp</option>
                  <option value="email">Enviar por correo</option>
                </select>
                <div className="chatbot-contact-actions">
                  <button
                    type="button"
                    onClick={() => {
                      setContactOpen(false)
                      setShowOptions(true)
                    }}
                  >
                    Volver
                  </button>
                  <button type="submit">Preparar mensaje</button>
                </div>
              </form>
            )}

            {ended && !typing && (
              <button
                className="chatbot-restart"
                type="button"
                onClick={restartConversation}
              >
                Iniciar una nueva conversación
              </button>
            )}
          </div>

          {!ended && !contactOpen && (
            <div className="chatbot-composer">
              <form onSubmit={sendQuestion}>
                <input
                  name="question"
                  autoComplete="off"
                  placeholder="Escribe tu consulta..."
                  aria-label="Escribe tu consulta"
                  disabled={typing}
                />
                <button
                  type="submit"
                  aria-label="Enviar consulta"
                  disabled={typing}
                >
                  <ChatIcon name="send" size={18} />
                </button>
              </form>
              <button type="button" onClick={endConversation}>
                Finalizar conversación
              </button>
            </div>
          )}
        </section>
      )}

      <button
        className="chatbot-launcher"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={
          open ? "Cerrar asistente virtual" : "Abrir asistente virtual"
        }
        aria-expanded={open}
      >
        <span className="chatbot-launcher-ring" />
        <span className="chatbot-launcher-icon">
          <ChatIcon name={open ? "close" : "robot"} size={28} />
          {!open && <i>+</i>}
        </span>
        {!open && <span className="chatbot-launcher-status" />}
      </button>
    </div>
  )
}
