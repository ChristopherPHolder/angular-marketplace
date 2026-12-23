import type { Picture } from '@marketplace/core/media/util';
import type { User } from '@marketplace/entities/user/model';

/**
 * Believable people, the same every time. Say only what the test is about:
 * `userMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const userMother = {
  build: (changes: Partial<User> = {}): User => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<User> = {}): readonly User[] =>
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

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): User {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'invited', 'blocked', 'closed'] as const, n),
    name: numbered(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    email:
      n % 4 === 3
        ? undefined
        : pick(
            ['ada@mail.invalid', 'milo@mail.invalid', 'noor@mail.invalid'],
            n,
          ),
    phone: n % 4 === 3 ? undefined : pick(['+00 555 0101', '+00 555 0144'], n),
    picture: n % 4 === 3 ? undefined : drawing(n),
    role: pick(['member', 'seller', 'staff'] as const, n),
    city:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Eastmere',
              'Northfield',
              'Lindenau',
              'Port Alder',
              'Westbrook',
              'Rivermouth',
              'Hollowdale',
              'Saint Orla',
            ],
            n,
          ),
    language: pick(['en', 'de', 'es'], n),
    about:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Collects old maps and answers within a day.',
              'Looking for things that last.',
              'Weekend tinkerer with too many projects.',
            ],
            n,
          ),
    verified: n % 3 === 0,
    purchases: n % 4 === 3 ? undefined : between(0, 40, n),
    joinedAt: daysFromStart(between(-1500, 0, n)),
    lastSeenAt: n % 4 === 3 ? undefined : daysFromStart(between(-30, 0, n)),
  };
}
