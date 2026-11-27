import { BUSINESS_INFO, type Language } from '../config/siteConfig';

export interface WhatsAppBookingParams {
  name?: string;
  service?: string;
  date?: string;
  time?: string;
}

/**
 * Formats the localized WhatsApp booking message.
 * Preserves the exact confirmed French template and provides matching Arabic & English translations.
 */
export function buildWhatsAppMessage(
  lang: Language,
  params: WhatsAppBookingParams = {}
): string {
  const name = params.name?.trim() || '';
  const service = params.service?.trim() || '';
  const date = params.date?.trim() || '';
  const time = params.time?.trim() || '';

  if (lang === 'ar') {
    return [
      'مرحباً لو سبا، أرغب في حجز جلسة.',
      '',
      `الاسم :${name ? ` ${name}` : ''}`,
      `الخدمة المطلوبة :${service ? ` ${service}` : ''}`,
      `التاريخ المطلوب :${date ? ` ${date}` : ''}`,
      `الوقت المطلوب :${time ? ` ${time}` : ''}`,
      '',
      'يرجى تأكيد التوفر، شكراً لكم.',
    ].join('\n');
  }

  if (lang === 'en') {
    return [
      'Hello Lou Spa, I would like to book a session.',
      '',
      `Name:${name ? ` ${name}` : ''}`,
      `Desired service:${service ? ` ${service}` : ''}`,
      `Preferred date:${date ? ` ${date}` : ''}`,
      `Preferred time:${time ? ` ${time}` : ''}`,
      '',
      'Thank you for confirming availability.',
    ].join('\n');
  }

  // French (default) — exact requested template
  return [
    'Bonjour Lou Spa, je souhaite réserver une séance.',
    '',
    `Nom :${name ? ` ${name}` : ''}`,
    `Service souhaité :${service ? ` ${service}` : ''}`,
    `Date souhaitée :${date ? ` ${date}` : ''}`,
    `Heure souhaitée :${time ? ` ${time}` : ''}`,
    '',
    'Merci de me confirmer la disponibilité.',
  ].join('\n');
}

export function buildWhatsAppUrl(
  lang: Language,
  params: WhatsAppBookingParams = {}
): string {
  const text = buildWhatsAppMessage(lang, params);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
