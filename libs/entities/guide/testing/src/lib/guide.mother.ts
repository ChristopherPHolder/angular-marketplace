import type { Picture } from '@marketplace/core/media/util';
import type { Guide } from '@marketplace/entities/guide/model';

/**
 * Believable guides, the same every time. Say only what the test is about:
 * `guideMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const guideMother = {
  build: (changes: Partial<Guide> = {}): Guide => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Guide> = {}): readonly Guide[] =>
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

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): Guide {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'draft', 'archived'] as const, n),
    title: numbered(
      [
        'What to check before you buy',
        'How to take pictures that sell',
        'Handing over in person',
      ],
      n,
    ),
    summary: pick(
      ['Ten minutes that save you a lot of trouble.', 'A list to take along.'],
      n,
    ),
    sections: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      heading: pick(['Before you start', 'What to look at', 'And then?'], n),
      text: pick(
        [
          'Take your time and write down what matters to you.',
          'Ask for the papers and compare the numbers.',
          'Agree on everything in writing, also between friends.',
        ],
        n,
      ),
    })),
    body:
      n % 4 === 3
        ? undefined
        : [
            { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
            {
              id: 'b2',
              kind: 'notice',
              tone: 'info',
              title: '',
              text: 'Take your time.',
            },
          ],
    cover: n % 4 === 3 ? undefined : drawing(n),
    topic: pick(['Buying', 'Selling', 'Safety', 'Events'], n),
    moreTopics: n % 4 === 3 ? undefined : someOf(['Safety', 'Events'], n),
    tags:
      n % 4 === 3
        ? undefined
        : someOf(['papers', 'winter', 'first time', 'delivery'], n),
    kind: pick(['article', 'checklist', 'video', 'event'] as const, n),
    authorName: pick(['Noor Vale', 'The editors'], n),
    minutes: between(2, 14, n),
    startsAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 80, n)),
    place: n % 4 === 3 ? undefined : pick(['Eastmere Hall', 'Online'], n),
    views: between(30, 9000, n),
    publishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-300, 0, n)),
  };
}
