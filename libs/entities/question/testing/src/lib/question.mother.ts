import {
  between,
  daysFromStart,
  motherOf,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Question } from '@marketplace/entities/question/model';

/** Believable questions, the same every time. In a list every one is different. */
export const questionMother = motherOf<Question>((n) => ({
  id: `demo:${n + 1}`,
  status: 'answered',
  text: pick(
    [
      'Can you also send it?',
      'Is the receipt still there?',
      'How will it be packed?',
      'Do I get an invoice?',
    ],
    n,
  ),
  askedById: `demo:${(n % 7) + 3}`,
  askedByName: pick(['Noor Vale', 'Lena Moor', 'Ivo Brandt'], n),
  listingId: `demo:${(n % 7) + 1}`,
  listingName: pick(
    ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
    n,
  ),
  answer: pick(
    [
      'Yes, well packed and insured.',
      'It is, and it goes with it.',
      'In a box inside a box.',
      'Yes, by e-mail on the same day.',
    ],
    n,
  ),
  answeredById: 'demo:2',
  answeredByName: 'Milo Brandt',
  helpful: between(0, 60, n),
  askedAt: daysFromStart(between(-500, -10, n)),
  answeredAt: daysFromStart(-5),
}));
