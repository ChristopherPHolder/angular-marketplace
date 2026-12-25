const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export const decode = (text) =>
  text
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16)),
    )
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (whole, name) => NAMED[name] ?? whole);

/** What people read, with a line for each paragraph. */
export function toText(html) {
  return decode(
    html
      .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '')
      .replace(/\s+/g, ' ')
      .replace(/<br\s*\/?>|<\/(p|li|div|h\d|tr)>/g, '\n')
      .replace(/<li[^>]*>/g, '• ')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * A line that goes on with a small letter, or ends in a small word such as “de”,
 * was only wrapped, wherever somebody copied the text from.
 */
export const unwrap = (text) =>
  text.replace(
    /(?<=[^\s.:;!?])\n(?=\p{Ll})|(?<=\p{L} \p{Ll}{1,2})\n(?=\S)/gu,
    ' ',
  );

const MAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
const CHAT = /(https?:\/\/)?(wa\.me|api\.whatsapp\.com)\/\S*/gi;
// Ten digits or more in a row, however they are grouped. Prices have commas.
const PHONE = /(?<![\d,.$])\(?\+?\d(?:[\s().·-]{0,3}\d){9,13}(?![\d,])/g;

/** People wrote these for the visitors of that site, not for a copy of it. */
export function withoutContacts(text) {
  return text
    .replace(MAIL, '')
    .replace(CHAT, '')
    .replace(PHONE, '')
    .replace(/[^\S\n]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * The number behind the WhatsApp button, which the site shows to everybody.
 * Those behind "show the number" aren't asked for.
 */
export function openNumberIn(page) {
  const [, number] = /https?:\/\/wa\.me\/(\d{10,15})\b/.exec(page) ?? [];
  return number && `+${number}`;
}

/** `1,000` → 1000, `300 por motor` → 300 */
export function toNumber(text = '') {
  const [found] = /\d[\d,]*(\.\d+)?/.exec(text) ?? [];
  return found === undefined ? undefined : Number(found.replaceAll(',', ''));
}
