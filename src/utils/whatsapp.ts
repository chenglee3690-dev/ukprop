export const WHATSAPP_DISPLAY_NUMBER = "+44 7462 268683";
export const WHATSAPP_DIGITS = "447462268683";

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_DIGITS}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
