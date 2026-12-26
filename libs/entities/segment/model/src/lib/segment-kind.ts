import { describeKind } from '@marketplace/core/kinds/util';

import type { Segment } from './segment';
import { SEGMENT_MATCH_OPTIONS, SEGMENT_STATUSES } from './segment-options';

/** Everything the shared views, pages, stores and sources know about segments. */
export const SEGMENT_KIND = describeKind<Segment>({
  name: 'segment',
  plural: 'segments',
  label: 'Segment',
  labelMany: 'Segments',
  icon: 'users',
  title: 'name',
  sort: 'name',
  search: ['name', 'description', 'ownerName'],
  statuses: SEGMENT_STATUSES,
  look: {
    subtitle: 'ownerName',
    facts: ['match', 'size', 'updatedAt'],
    text: 'description',
    moment: 'updatedAt',
    highlighted: ['size'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'description',
      label: 'What it is for',
      kind: 'long-text',
      optional: true,
    },
    {
      name: 'match',
      label: 'Who belongs to it',
      kind: 'choice',
      options: SEGMENT_MATCH_OPTIONS,
    },
    {
      name: 'conditions',
      label: 'Conditions',
      kind: 'items',
      fields: [
        { name: 'fact', label: 'What', kind: 'text' },
        { name: 'compare', label: 'Compared', kind: 'text' },
        { name: 'value', label: 'With', kind: 'text' },
      ],
    },
    { name: 'size', label: 'People in it', kind: 'number', system: true },
    {
      name: 'sizeBefore',
      label: 'People a month ago',
      kind: 'number',
      optional: true,
      system: true,
    },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
