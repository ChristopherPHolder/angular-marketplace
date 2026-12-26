import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Guide } from '@marketplace/entities/guide/model';

/** Believable guides, the same every time. In a list every one is different. */
export const guideMother = motherOf<Guide>((n) => ({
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
}));
