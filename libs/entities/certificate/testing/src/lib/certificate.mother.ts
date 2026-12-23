import type { Certificate } from '@marketplace/entities/certificate/model';

/**
 * Believable certificates, the same every time. Say only what the test is about:
 * `certificateMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const certificateMother = {
  build: (changes: Partial<Certificate> = {}): Certificate => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Certificate> = {},
  ): readonly Certificate[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): Certificate {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['valid', 'pending', 'expired', 'revoked', 'rejected'] as const,
      n,
    ),
    title: numbered(
      ['Electrical safety', 'Tax exemption', 'Proof of origin'],
      n,
    ),
    kind: pick(['safety', 'tax', 'origin', 'authenticity'] as const, n),
    holder: pick(['Harbour Supply', 'Ada Field', 'Calder Schools'], n),
    companyId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    companyName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
            n,
          ),
    issuer: pick(
      ['Eastmere Test Lab', 'Port Alder Chamber', 'Northfield Office'],
      n,
    ),
    issuedAt: daysFromStart(between(-600, 0, n)),
    expiresAt: daysFromStart(between(-30, 600, n)),
    fileName:
      n % 4 === 3 ? undefined : pick(['certificate.pdf', 'proof.pdf'], n),
  };
}
