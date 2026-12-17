// WhatsApp is a click-to-chat handoff. The visitor sends the message themselves.
export const MAHAK_WHATSAPP = '13658830338'

export function whatsappReplyUrl(message) {
  if (typeof message !== 'string' || !message.trim()) throw new TypeError('A reply is required.')
  return `https://wa.me/${MAHAK_WHATSAPP}?text=${encodeURIComponent(message)}`
}
