import type { AbuseReport } from '@marketplace/entities/abuse-report/model';

/**
 * Believable reports, the same every time. Say only what the test is about:
 * `abuseReportMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const abuseReportMother = {
  build: (changes: Partial<AbuseReport> = {}): AbuseReport => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<AbuseReport> = {},
  ): readonly AbuseReport[] =>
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

function create(n: number): AbuseReport {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['action-taken', 'open', 'investigating', 'dismissed'] as const,
      n,
    ),
    subjectText: numbered(
      ['A listing with copied pictures', 'A person who asks for money outside'],
      n,
    ),
    subject: pick(['listing', 'person', 'message', 'review'] as const, n),
    listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    listingName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
            n,
          ),
    reportedUserId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    reportedUserName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    reason: pick(
      [
        'fraud',
        'prohibited',
        'wrong-information',
        'offensive',
        'spam',
      ] as const,
      n,
    ),
    description: pick(
      [
        'The same pictures are on three other listings.',
        'They want to be paid by gift card.',
      ],
      n,
    ),
    reportedById: `demo:${(n % 7) + 1}`,
    reportedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    priority: pick(['low', 'normal', 'high'] as const, n),
    handledById: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    handledByName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    decision:
      n % 4 === 3
        ? undefined
        : pick(['The listing was taken down.', 'Nothing wrong with it.'], n),
    reportedAt: daysFromStart(between(-60, 0, n)),
  };
}
