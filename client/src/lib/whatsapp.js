export const WHATSAPP_NUMBER = '51996557689'

export function buildWhatsAppUrl(message = '') {
  const encodedMessage = encodeURIComponent(message ?? '')
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}&type=phone_number&app_absent=0`
}

function language() {
  return ({ esp: 'es', fr: 'fr' })[globalThis.location?.pathname.split('/')[1]] || 'en'
}

export function buildClassInquiryMessage(item) {
  const lang = language()
  const labels = {
    es: ['¡Hola! Quisiera información sobre esta clase', 'Duración', 'Precio', 'Incluye'],
    fr: ['Bonjour, je souhaite en savoir plus sur ce cours', 'Durée', 'Prix', 'Inclus'],
    en: ["Hi! I'd like more information about this class", 'Duration', 'Price', 'Includes'],
  }[lang]
  const values = [item?.title, item?.duration, item?.price, item?.features?.join?.(', ')]
  return labels.map((label, i) => values[i] ? label + ': ' + values[i] : i ? '' : label).filter(Boolean).join('. ') + '.'
}

export function defaultInquiryMessage(context) {
  const [intro, ...labels] = {
    es: ['¡Hola! Quisiera más información.', 'Viaje', 'Página', 'Duración', 'Personas', 'Fechas', 'Nivel'],
    fr: ['Bonjour, je souhaite avoir plus de renseignements.', 'Voyage', 'Page', 'Durée', 'Personnes', 'Dates', 'Niveau'],
    en: ["Hi! I'd like more information.", 'Trip', 'Page', 'Duration', 'Guests', 'Dates', 'Level'],
  }[language()]
  if (!context || context === 'Header') return intro
  if (typeof context === 'string') return intro + ' ' + context
  const details = ['tripName', 'page', 'duration', 'guests', 'dates', 'level']
    .map((key, i) => context[key] ? labels[i] + ': ' + context[key] : '')
    .filter(Boolean)
  return [intro, details.join(' | ')].join(' ').trim()
}
