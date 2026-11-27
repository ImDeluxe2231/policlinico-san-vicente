// Canal oficial compartido por el asistente y el botón flotante.
export const OFFICIAL_WHATSAPP = '51972806213'
export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, me comunico desde la página web del Policlínico San Vicente. Quisiera recibir más información sobre sus servicios y orientación personalizada.'
export function whatsappUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(message)}`
}

// Horario general confirmado por el policlínico.
export const ATTENTION_HOURS = {
  weekdays: 'Lunes a viernes de 7:00 a. m. a 8:00 p. m.',
  saturday: 'Sábados de 7:00 a. m. a 7:00 p. m.',
  summary: 'Lunes a viernes de 7:00 a. m. a 8:00 p. m. Sábados de 7:00 a. m. a 7:00 p. m.',
} as const
