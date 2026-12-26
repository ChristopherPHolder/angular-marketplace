import { describeKind } from '@marketplace/core/kinds/util';
import { cleanAnswers } from '@marketplace/core/forms/util';
import type { FormAnswer } from './form-answer';
import {
  FORM_ANSWER_PLACE_OPTIONS,
  FORM_ANSWER_STATUSES,
} from './form-answer-options';

/** Everything the shared views, pages, stores and sources know about answers. */
export const FORM_ANSWER_KIND = describeKind<FormAnswer>({
  name: 'form-answer',
  plural: 'form-answers',
  label: 'Answer',
  labelMany: 'Answers',
  icon: 'message',
  title: 'from',
  sort: '-sentAt',
  search: ['formName', 'from', 'note'],
  statuses: FORM_ANSWER_STATUSES,
  look: {
    subtitle: 'formName',
    facts: ['place', 'seconds', 'sentAt'],
    text: 'note',
    moment: 'sentAt',
  },
  fields: [
    {
      name: 'formId',
      label: 'Form',
      kind: 'reference',
      to: 'form',
      nameField: 'formName',
    },
    { name: 'from', label: 'From', kind: 'text' },
    {
      name: 'personId',
      label: 'Account',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'personName',
      isOwner: true,
    },
    { name: 'values', label: 'Answers', kind: 'format', read: cleanAnswers },
    {
      name: 'place',
      label: 'Where',
      kind: 'choice',
      options: FORM_ANSWER_PLACE_OPTIONS,
    },
    { name: 'seconds', label: 'Time taken', kind: 'number', unit: 'second' },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'sentAt', label: 'Sent', kind: 'date', system: true },
  ],
});
