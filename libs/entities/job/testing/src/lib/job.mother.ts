import type { Money } from '@marketplace/toolkit/money';
import type { Job } from '@marketplace/entities/job/model';

/**
 * Believable jobs, the same every time. Say only what the test is about:
 * `jobMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const jobMother = {
  build: (changes: Partial<Job> = {}): Job => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Job> = {}): readonly Job[] =>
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

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Job {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'draft', 'paused', 'filled', 'closed'] as const, n),
    title: numbered(
      ['Warehouse lead', 'Product designer', 'Customer care, evenings'],
      n,
    ),
    team: pick(
      [
        'product',
        'care',
        'logistics',
        'marketing',
        'finance',
        'people',
        'stores',
      ] as const,
      n,
    ),
    kind: pick(
      ['full-time', 'part-time', 'temporary', 'apprenticeship'] as const,
      n,
    ),
    workplace: pick(['on-site', 'hybrid', 'remote'] as const, n),
    level: pick(['starting', 'some', 'senior'] as const, n),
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
    country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
    summary: pick(
      ['You make sure that every parcel leaves on the day it should.'],
      n,
    ),
    about: pick(['You lead a team of eight and plan the week with them.'], n),
    tasks: someOf(
      ['Plan the shifts', 'Keep the shelves in order', 'Talk to the carriers'],
      n,
    ),
    skills: someOf(
      [
        'You like order',
        'You have led people before',
        'You speak two languages',
      ],
      n,
    ),
    offers: someOf(
      ['30 days off', 'A ticket for the train', 'Time to learn'],
      n,
    ),
    payFrom: euros(between(2000, 3500, n)),
    payTo: euros(between(3600, 6000, n)),
    hours: between(16, 40, n),
    questions: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      id: pick(['start', 'shifts'], n),
      question: pick(
        ['When could you start?', 'Could you work on Saturdays?'],
        n,
      ),
      kind: pick(['text', 'yes-no', 'number'] as const, n),
      required: n % 3 === 0,
    })),
    managerId: `demo:${(n % 7) + 1}`,
    managerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    places: between(1, 3, n),
    applicants: n % 4 === 3 ? undefined : between(0, 40, n),
    startsAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 90, n)),
    publishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-60, 0, n)),
    closesAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 45, n)),
  };
}
