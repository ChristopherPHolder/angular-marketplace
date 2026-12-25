import { describeKind } from '@marketplace/core/kinds/util';

import type { Question } from './question';
import { QUESTION_STATUSES } from './question-options';

/** Everything the shared views, pages, stores and sources know about questions. */
export const QUESTION_KIND = describeKind<Question>({
  name: 'question',
  plural: 'questions',
  label: 'Question',
  labelMany: 'Questions',
  icon: 'help',
  title: 'text',
  sort: '-askedAt',
  search: ['text', 'answer', 'askedByName', 'listingName'],
  statuses: QUESTION_STATUSES,
  look: {
    subtitle: 'askedByName',
    facts: ['listingName', 'helpful', 'askedAt'],
    moment: 'askedAt',
    words: { name: 'answer', missing: 'Nobody answered yet' },
    highlighted: ['answer', 'answeredByName'],
  },
  fields: [
    { name: 'text', label: 'Question', kind: 'text' },
    {
      name: 'askedById',
      label: 'Asked by',
      kind: 'reference',
      to: 'user',
      nameField: 'askedByName',
      isOwner: true,
    },
    {
      name: 'listingId',
      label: 'About',
      kind: 'reference',
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
      isInternal: true,
    },
    {
      name: 'answer',
      label: 'Answer',
      kind: 'long-text',
      optional: true,
      asks: 'never',
    },
    {
      name: 'answeredById',
      label: 'Answered by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'answeredByName',
    },
    {
      name: 'helpful',
      label: 'Found helpful',
      kind: 'number',
      system: true,
      isInternal: true,
    },
    { name: 'askedAt', label: 'Asked', kind: 'date', system: true },
    {
      name: 'answeredAt',
      label: 'Answered',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
