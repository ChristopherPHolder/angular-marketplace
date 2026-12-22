/** Without I, L, O and U: they look like 1 and 0, and can't spell rude words. */
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

/** For things that have no id yet, such as a draft or a request. */
export function randomId(): string {
  // Browsers only offer `randomUUID` over https, so not when testing on a phone.
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = randomBytes(16);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0'));
  return [
    [0, 4],
    [4, 6],
    [6, 8],
    [8, 10],
    [10, 16],
  ]
    .map(([start, end]) => hex.slice(start, end).join(''))
    .join('-');
}

/**
 * A code people read out or type in, such as `7KQ2-M9XD` for a pickup or gift
 * card. Eight characters are a trillion codes: enough to not guess one when
 * the server limits the attempts.
 */
export function readableCode(length = 8): string {
  // 256 is a multiple of 32, so every character is equally likely.
  const characters = Array.from(
    randomBytes(length),
    (byte) => ALPHABET[byte % ALPHABET.length],
  );
  return inGroups(characters.join(''));
}

/** Undoes what people change when they type a code: `7kq2 m9xd`, or O for 0. */
export function normalizeCode(text: string): string {
  return inGroups(
    text
      .toUpperCase()
      .replace(/[^A-Z\d]/g, '')
      .replace(/O/g, '0')
      .replace(/[IL]/g, '1'),
  );
}

/**
 * Always the same number below `buckets` for the same id. Gives someone without
 * a picture their color, or puts them in a group.
 */
export function bucketOf(id: string, buckets: number): number {
  // FNV-1a: short, and spreads ids that differ in one character.
  let hash = 0x811c9dc5;
  for (let index = 0; index < id.length; index++) {
    hash = Math.imul(hash ^ id.charCodeAt(index), 0x01000193);
  }
  return ((hash ^ (hash >>> 15)) >>> 0) % buckets;
}

function inGroups(code: string): string {
  return code.replace(/(.{4})(?=.)/g, '$1-');
}

function randomBytes(length: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(length));
}
