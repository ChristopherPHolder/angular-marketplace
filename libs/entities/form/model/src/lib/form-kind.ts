import { describeKind } from '@marketplace/core/kinds/util';
import { cleanQuestions } from '@marketplace/core/forms/util';
import type { Form } from './form';
import { FORM_KIND_OPTIONS, FORM_STATUSES } from './form-options';

/** Everything the shared views, pages, stores and sources know about forms. */
export const FORM_KIND = describeKind<Form>({
  name: 'form',
  plural: 'forms',
  label: 'Form',
  labelMany: 'Forms',
  icon: 'edit',
  title: 'name',
  sort: '-updatedAt',
  search: ['name', 'intro'],
  statuses: FORM_STATUSES,
  look: {
    subtitle: 'ownerName',
    facts: ['kind', 'answers', 'closesAt'],
    text: 'intro',
    moment: 'updatedAt',
    highlighted: ['questions', 'answers'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'kind', label: 'Kind', kind: 'choice', options: FORM_KIND_OPTIONS },
    { name: 'intro', label: 'Introduction', kind: 'long-text', optional: true },
    {
      name: 'questions',
      label: 'Questions',
      kind: 'format',
      read: (value: unknown) =>
        Array.isArray(value) ? cleanQuestions(value) : undefined,
    },
    { name: 'button', label: 'Button', kind: 'text' },
    { name: 'thanks', label: 'After sending', kind: 'long-text' },
    { name: 'language', label: 'Language', kind: 'text' },
    { name: 'needsAccount', label: 'Only with an account', kind: 'flag' },
    { name: 'once', label: 'Only once per person', kind: 'flag' },
    { name: 'most', label: 'Closes after', kind: 'number', optional: true },
    { name: 'opensAt', label: 'Opens', kind: 'date', optional: true },
    { name: 'closesAt', label: 'Closes', kind: 'date', optional: true },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'answers', label: 'Answers', kind: 'number', system: true },
    {
      name: 'opened',
      label: 'Opened',
      kind: 'number',
      optional: true,
      system: true,
    },
    { name: 'updatedAt', label: 'Changed', kind: 'date', system: true },
  ],
});
