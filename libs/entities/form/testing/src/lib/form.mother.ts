import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Form } from '@marketplace/entities/form/model';

/** Believable forms, the same every time. In a list every one is different. */
export const formMother = motherOf<Form>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['open', 'draft', 'closed', 'archived'] as const, n),
  name: numbered(['Ask for a visit', 'How was your order?', 'Recipe'], n),
  kind: pick(['form', 'survey', 'poll', 'content-type'] as const, n),
  intro:
    n % 4 === 3
      ? undefined
      : pick(['It takes two minutes.', 'We answer within a day.'], n),
  questions: [
    { name: 'how', label: 'How was it?', type: 'scale', min: 0, max: 10 },
    { name: 'why', label: 'Why?', type: 'long-text' },
  ],
  button: pick(['Send', 'Send my answers'], n),
  thanks: pick(['Thank you! We read every answer.'], n),
  language: pick(['en', 'de', 'es'], n),
  needsAccount: n % 3 === 0,
  once: n % 3 === 0,
  most: n % 4 === 3 ? undefined : between(100, 5000, n),
  opensAt: n % 4 === 3 ? undefined : daysFromStart(between(-60, 0, n)),
  closesAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 60, n)),
  ownerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  ownerName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  answers: between(0, 900, n),
  opened: n % 4 === 3 ? undefined : between(0, 2400, n),
  updatedAt: daysFromStart(between(-200, 0, n)),
}));
