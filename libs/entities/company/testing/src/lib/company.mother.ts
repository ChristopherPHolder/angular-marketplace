import type { Picture } from '@marketplace/core/media/util';
import type { Company } from '@marketplace/entities/company/model';

/**
 * Believable companies, the same every time. Say only what the test is about:
 * `companyMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const companyMother = {
  build: (changes: Partial<Company> = {}): Company => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Company> = {}): readonly Company[] =>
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

function create(n: number): Company {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'prospect', 'paused', 'ended'] as const, n),
    name: numbered(
      ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
      n,
    ),
    number: pick(['K-301', 'K-302'], n),
    taxNumber:
      n % 4 === 3 ? undefined : pick(['XX 204 118 01', 'XX 204 118 02'], n),
    logo: n % 4 === 3 ? undefined : drawing(n),
    industry: pick(
      [
        'health',
        'education',
        'hospitality',
        'building',
        'retail',
        'office',
      ] as const,
      n,
    ),
    contactId: `demo:${(n % 7) + 1}`,
    contactName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    managerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    managerName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    memberIds: Array.from({ length: 3 }, (_, index) => `demo:${n + index + 1}`),
    addressId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    addressName:
      n % 4 === 3
        ? undefined
        : pick(
            [
              '12 Harbour Street',
              '4 Mill Lane',
              '88 Orchard Road',
              '31 Station Square',
            ],
            n,
          ),
    city: pick(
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
    note:
      n % 4 === 3
        ? undefined
        : pick(
            ['Wants a stand near the entrance.', 'Visit once a quarter.'],
            n,
          ),
    since: daysFromStart(between(-1500, 0, n)),
  };
}
