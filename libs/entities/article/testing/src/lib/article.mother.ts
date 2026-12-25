import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Article } from '@marketplace/entities/article/model';

/** Believable articles, the same every time. In a list every one is different. */
export const articleMother = motherOf<Article>((n) => ({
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
    ['Ten minutes that save you a lot of trouble.', 'Come by and have a look.'],
    n,
  ),
  picture: n % 4 === 3 ? undefined : drawing(n),
  body: [
    { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
    {
      id: 'b2',
      kind: 'notice',
      tone: 'info',
      title: '',
      text: 'Take your time.',
    },
  ],
  topic: pick(['Buying', 'Care', 'Company'], n),
  tags: someOf(['winter', 'beginners', 'delivery', 'stores'], n),
  language: pick(['en', 'de', 'es'], n),
  authorId: `demo:${(n % 7) + 1}`,
  authorName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  editorId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  editorName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  reviewerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  reviewerName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  stage:
    n % 4 === 3
      ? undefined
      : pick(['writing', 'review', 'approved'] as const, n),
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
              kind: 'heading',
              title: 'Before you start',
              level: 2,
            },
            {
              id: 'b2',
              kind: 'notice',
              tone: 'info',
              title: '',
              text: 'Take your time.',
            },
          ],
        },
  translations: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    language: pick(['de', 'es'], n),
    title: numbered(['Vor dem Winter', 'Antes del invierno'], n),
    summary: pick(
      ['Zehn Minuten, die sich lohnen.', 'Diez minutos bien usados.'],
      n,
    ),
    body: [
      { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
      {
        id: 'b2',
        kind: 'notice',
        tone: 'info',
        title: '',
        text: 'Take your time.',
      },
    ],
    basedOn: pick(['1f3a'], n),
    checked: n % 3 === 0,
  })),
  customerName:
    n % 4 === 3
      ? undefined
      : pick(['Pellworth Ferries', 'The Lantern Room'], n),
  figures: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    value: pick(['3 days', '40 %'], n),
    label: pick(['until the first delivery', 'less packaging'], n),
  })),
  posts:
    n % 4 === 3
      ? undefined
      : Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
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
}));
