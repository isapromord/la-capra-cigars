const WHATSAPP_NUMBER = '18297886176';

/** Opens a WhatsApp chat with La Capra, with the form details already written. */
export function sendToWhatsApp(title: string, fields: [label: string, value: string | number][]) {
  const text = [`*${title}*`, '', ...fields.map(([label, value]) => `${label}: ${value}`)].join('\n');
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  // In-app browsers (Instagram, Facebook) can block new tabs: use the same one then.
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else window.location.href = url;
}
