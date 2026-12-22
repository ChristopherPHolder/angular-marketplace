import type { Picture } from '@marketplace/core/media/util';
import type { Article } from '@marketplace/entities/article/model';

/**
 * Believable articles, the same every time. Say only what the test is about:
 * `articleMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const articleMother = {
  build: (changes: Partial<Article> = {}): Article => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Article> = {}): readonly Article[] =>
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

function create(n: number): Article {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'draft', 'scheduled', 'archived'] as const, n),
    kind: pick(
      [
        'guide',
        'news',
        'page',
        'help',
        'story',
        'feature',
        'press-release',
        'social',
      ] as const,
      n,
    ),
    title: numbered(
      [
        'What to check before winter',
        'Our new store by the harbour',
        'How to send something back',
      ],
      n,
    ),
    slug: pick(['before-winter', 'new-store', 'send-something-back'], n),
    summary: pick(
      [
        'Ten minutes that save you a lot of trouble.',
        'Come by and have a look.',
      ],
      n,
    ),
    picture: n % 4 === 3 ? undefined : drawing(n),
    body: [
      {
        id: 'b1',
        kind: 'heading' as const,
        title: pick(['Before you start', 'What we found'], n),
        level: 2 as const,
      },
      {
        id: 'b2',
        kind: 'notice' as const,
        tone: 'info' as const,
        title: '',
        text: pick(['Take your time.', 'Ask us anything.'], n),
      },
    ],
    topic: pick(['Buying', 'Care', 'Company'], n),
    tags: someOf(['winter', 'beginners', 'delivery', 'stores'], n),
    language: pick(['en', 'de', 'es'], n),
    authorId: `demo:${(n % 7) + 1}`,
    authorName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    reviewerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    reviewerName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    stage: pick(['writing', 'review', 'approved'] as const, n),
    changes:
      n % 4 === 3
        ? undefined
        : {
            title: numbered(['What to check before winter comes'], n),
            summary: pick(['Ten minutes that save you a cold morning.'], n),
            picture: n % 4 === 3 ? undefined : drawing(n),
            body: [
              {
                id: 'b1',
                kind: 'heading' as const,
                title: pick(['Before you start', 'What we found'], n),
                level: 2 as const,
              },
              {
                id: 'b2',
                kind: 'notice' as const,
                tone: 'info' as const,
                title: '',
                text: pick(['Take your time.', 'Ask us anything.'], n),
              },
            ],
          },
    translations: Array.from({ length: 2 }, (_, index) => index + n).map(
      (n) => ({
        language: pick(['de', 'es'], n),
        title: numbered(['Vor dem Winter', 'Antes del invierno'], n),
        summary: pick(
          ['Zehn Minuten, die sich lohnen.', 'Diez minutos bien usados.'],
          n,
        ),
        body: [
          {
            id: 'b1',
            kind: 'heading' as const,
            title: pick(['Before you start', 'What we found'], n),
            level: 2 as const,
          },
          {
            id: 'b2',
            kind: 'notice' as const,
            tone: 'info' as const,
            title: '',
            text: pick(['Take your time.', 'Ask us anything.'], n),
          },
        ],
        basedOn: pick(['1f3a'], n),
        checked: n % 3 === 0,
      }),
    ),
    customerName:
      n % 4 === 3
        ? undefined
        : pick(['Pellworth Ferries', 'The Lantern Room'], n),
    figures: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      value: pick(['3 days', '40 %'], n),
      label: pick(['until the first delivery', 'less packaging'], n),
    })),
    posts: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      channel: pick(['short', 'pictures'], n),
      text: pick(['Winter is coming. So is our checklist.'], n),
    })),
    searchTitle: n % 4 === 3 ? undefined : pick(['Winter checklist'], n),
    searchDescription:
      n % 4 === 3
        ? undefined
        : pick(['What to check before winter, in ten minutes.'], n),
    keyword: n % 4 === 3 ? undefined : pick(['winter checklist'], n),
    unlisted: n % 3 === 0,
    publishAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 40, n)),
    publishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-300, 0, n)),
    updatedAt: daysFromStart(between(-60, 0, n)),
    views: between(30, 9000, n),
    guideId: n % 4 === 3 ? undefined : pick(['demo:1'], n),
  };
}
