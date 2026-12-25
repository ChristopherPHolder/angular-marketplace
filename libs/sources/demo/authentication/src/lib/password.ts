import { Effect } from 'effect';

/**
 * PBKDF2 as OWASP suggests it, from what every JavaScript runtime brings. With
 * a library at hand, argon2id is the better choice.
 */
const ROUNDS = 600_000;

/** With everything needed to check it later, also after the rounds went up. */
export const hashPassword = Effect.fn('hashPassword')(function* (
  password: string,
) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = yield* derive(password, salt, ROUNDS);
  return `pbkdf2-sha256$${ROUNDS}$${toHex(salt)}$${toHex(key)}`;
});

export const isPasswordOf = Effect.fn('isPasswordOf')(function* (
  hash: string,
  password: string,
) {
  const [kind, rounds, salt = '', expected = ''] = hash.split('$');
  if (kind !== 'pbkdf2-sha256') return false;
  const key = yield* derive(
    password,
    fromHex(salt),
    Number.parseInt(rounds, 10),
  );
  return isSame(toHex(key), expected);
});

const derive = Effect.fnUntraced(function* (
  password: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number,
) {
  const key = yield* Effect.promise(() =>
    crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password.normalize()),
      'PBKDF2',
      false,
      ['deriveBits'],
    ),
  );
  const bits = yield* Effect.promise(() =>
    crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
      key,
      256,
    ),
  );
  return new Uint8Array(bits);
});

/** Takes the same time wherever they differ. */
function isSame(one: string, other: string): boolean {
  let different = one.length ^ other.length;
  for (let at = 0; at < one.length; at++) {
    different |= one.charCodeAt(at) ^ other.charCodeAt(at);
  }
  return different === 0;
}

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

const fromHex = (text: string) =>
  Uint8Array.from(text.match(/../g) ?? [], (pair) => Number.parseInt(pair, 16));
