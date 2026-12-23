import { createHmac, randomBytes } from 'node:crypto';

/**
 * The six digits an authenticator app shows (RFC 6238), and the key it needs
 * for them. Both sides work them out from the key and the time.
 */

const PERIOD = 30 * 1000;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

/** Which half minute it is. */
export const periodOf = (time: number) => Math.floor(time / PERIOD);

export function newKey(): string {
  // 32 letters, so five bits are left over nowhere.
  return [...randomBytes(32)].map((byte) => LETTERS[byte % 32]).join('');
}

export function codeAt(key: string, period: number): string {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(period));
  const hash = createHmac('sha1', bytesOf(key)).update(counter).digest();
  const offset = hash[hash.length - 1] & 15;
  const number = hash.readUInt32BE(offset) & 0x7fffffff;
  return String(number % 1_000_000).padStart(6, '0');
}

/** What an authenticator app opens or scans. */
export function linkFor(key: string, market: string, name: string): string {
  const label = [market, name].map(encodeURIComponent).join(':');
  const issuer = encodeURIComponent(market);
  return `otpauth://totp/${label}?secret=${key}&issuer=${issuer}`;
}

function bytesOf(key: string): Buffer {
  const bits = [...key]
    .map((letter) => LETTERS.indexOf(letter).toString(2).padStart(5, '0'))
    .join('');
  return Buffer.from(
    (bits.match(/.{8}/g) ?? []).map((byte) => Number.parseInt(byte, 2)),
  );
}
