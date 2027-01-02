import { Buffer } from 'node:buffer';
import { pbkdf2, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { Effect } from 'effect';

const LENGTH = 32;

/**
 * Scrypt, as OWASP suggests it for 16 MB. Cloudflare has no argon2id, and lets
 * nobody do more than 100,000 rounds of PBKDF2, a sixth of what that needs.
 */
const COST = { N: 2 ** 14, r: 8, p: 5 };

/** With everything needed to check it later, also after the cost went up. */
export const hashPassword = Effect.fn('hashPassword')(function* (
  password: string,
) {
  const salt = randomBytes(16);
  const key = yield* byScrypt(password, salt, COST);
  const { N, r, p } = COST;
  return `scrypt$${N}$${r}$${p}$${salt.toString('hex')}$${key.toString('hex')}`;
});

export const isPasswordOf = Effect.fn('isPasswordOf')(function* (
  hash: string,
  password: string,
) {
  const [kind, ...parts] = hash.split('$');
  const expected = Buffer.from(parts.pop() ?? '', 'hex');
  const salt = Buffer.from(parts.pop() ?? '', 'hex');
  const [first, r, p] = parts.map(Number);
  if (expected.length !== LENGTH) return false;
  if (kind === 'scrypt') {
    const key = yield* byScrypt(password, salt, { N: first, r, p });
    return timingSafeEqual(key, expected);
  }
  // What was kept before January 2027.
  if (kind === 'pbkdf2-sha256') {
    const key = yield* Effect.promise(() =>
      promisify(pbkdf2)(password.normalize(), salt, first, LENGTH, 'sha256'),
    );
    return timingSafeEqual(key, expected);
  }
  return false;
});

const byScrypt = (password: string, salt: Buffer, cost: typeof COST) =>
  Effect.promise(
    () =>
      new Promise<Buffer>((resolve, reject) =>
        scrypt(password.normalize(), salt, LENGTH, cost, (error, key) =>
          error ? reject(error) : resolve(key),
        ),
      ),
  );
