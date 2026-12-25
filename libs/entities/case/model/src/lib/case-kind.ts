import { describeKind } from '@marketplace/core/kinds/util';

import type { Case } from './case';
import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
} from './case-options';

/** Everything the shared views, pages, stores and sources know about cases. */
export const CASE_KIND = describeKind<Case>({
  name: 'case',
  plural: 'cases',
  label: 'Case',
  labelMany: 'Cases',
  icon: 'help',
  title: 'subject',
  sort: '-updatedAt',
  search: ['number', 'subject', 'text', 'openedByName'],
  statuses: CASE_STATUSES,
  way: ['new', 'open', 'waiting'],
  look: {
    subtitle: 'openedByName',
    facts: ['number', 'topic', 'priority'],
    text: 'text',
    moment: 'updatedAt',
    words: { name: 'text' },
    highlighted: ['number', 'assigneeName', 'satisfaction', 'answerBy'],
  },
  fields: [
    { name: 'number', label: 'Case number', kind: 'text', system: true },
    { name: 'subject', label: 'Subject', kind: 'text' },
    { name: 'text', label: 'What it is about', kind: 'long-text' },
    {
      name: 'topic',
      label: 'Topic',
      kind: 'choice',
      options: CASE_TOPIC_OPTIONS,
    },
    {
      name: 'priority',
      label: 'Priority',
      kind: 'choice',
      options: CASE_PRIORITY_OPTIONS,
      isInternal: true,
      asks: 'never',
    },
    {
      name: 'openedById',
      label: 'Opened by',
      kind: 'reference',
      to: 'user',
      nameField: 'openedByName',
      isOwner: true,
    },
    {
      name: 'assigneeId',
      label: 'Handled by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'assigneeName',
      isInternal: true,
      isOwner: true,
    },
    {
      name: 'conversationId',
      label: 'Conversation',
      kind: 'reference',
      optional: true,
      to: 'conversation',
      nameField: 'conversationName',
    },
    {
      name: 'satisfaction',
      label: 'How it went',
      kind: 'rating',
      optional: true,
      isInternal: true,
      asks: 'never',
    },
    { name: 'openedAt', label: 'Opened', kind: 'date', system: true },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
    {
      name: 'answerBy',
      label: 'Answer until',
      kind: 'date',
      optional: true,
      asks: 'never',
    },
  ],
});
