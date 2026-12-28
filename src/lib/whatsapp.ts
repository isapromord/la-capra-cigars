const WHATSAPP_NUMBER = '18297886176';
export const WHATSAPP_DISPLAY = '+1 (829) 788-6176';
const chatUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** Plain contact link, with a greeting already written. */
export const WHATSAPP_URL = chatUrl('Hola, vengo de la página de La Capra Oficial y quiero más información.');

/** Pre-filled WhatsApp link for the December 2027 5th Anniversary launch list. */
export const ONE_MILLION_WHATSAPP_URL = chatUrl(
  'Hola, quiero recibir aviso del lanzamiento de La Capra One Million — 5th Anniversary Edition (diciembre 2027).'
);

/** Opens a WhatsApp chat with La Capra, with the form details already written. */
export function sendToWhatsApp(title: string, fields: [label: string, value: string | number][]) {
  const text = [`*${title}*`, '', ...fields.map(([label, value]) => `${label}: ${value}`)].join('\n');
  const url = chatUrl(text);
  // In-app browsers (Instagram, Facebook) can block new tabs: use the same one then.
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else window.location.href = url;
}
