import type { ApiRequest } from '@marketplace/entities/api-request/model';

/**
 * Believable requests, the same every time. Say only what the test is about:
 * `apiRequestMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const apiRequestMother = {
  build: (changes: Partial<ApiRequest> = {}): ApiRequest => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<ApiRequest> = {},
  ): readonly ApiRequest[] =>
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

function create(n: number): ApiRequest {
  return {
    id: `demo:${n + 1}`,

    method: pick(['GET', 'POST', 'PUT', 'DELETE'] as const, n),
    path: numbered(['/v1/listings', '/v1/orders/demo:4', '/v1/orders'], n),
    keyId: `demo:${(n % 7) + 1}`,
    keyName: pick(
      ['Price import', 'Nightly backup', 'Our website', 'Trying things out'],
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    statusCode: between(200, 200, n),
    milliseconds: between(12, 900, n),
    question: n % 4 === 3 ? undefined : { pageSize: 10 },
    answer: n % 4 === 3 ? undefined : { total: 180 },
    problem:
      n % 4 === 3 ? undefined : pick(['This key may not change orders'], n),
    at: daysFromStart(between(-6, 0, n)),
  };
}
