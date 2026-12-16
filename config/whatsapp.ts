const WHATSAPP_BASE = "https://wa.me/";
export const PUBLIC_WHATSAPP_URL = WHATSAPP_BASE + "33744407973";

export function whatsappMessageUrl(phoneDigits: string, message: string) {
  return WHATSAPP_BASE + phoneDigits + "?text=" + encodeURIComponent(message);
}
