import { describeKind } from '@marketplace/core/kinds/util';

import type { Policy } from './policy';
import { POLICY_AREA_OPTIONS, POLICY_STATUSES } from './policy-options';

/** Everything the shared views, pages, stores and sources know about policies. */
export const POLICY_KIND = describeKind<Policy>({
  name: 'policy',
  plural: 'policies',
  label: 'Policy',
  labelMany: 'Policies',
  icon: 'file',
  title: 'title',
  sort: 'title',
  search: ['title', 'summary', 'ownerName'],
  statuses: POLICY_STATUSES,
  way: ['draft', 'review', 'published', 'retired'],
  look: {
    subtitle: 'ownerName',
    facts: ['area', 'version', 'effectiveAt'],
    text: 'summary',
    moment: 'effectiveAt',
    highlighted: ['version', 'effectiveAt'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    {
      name: 'area',
      label: 'Area',
      kind: 'choice',
      options: POLICY_AREA_OPTIONS,
    },
    { name: 'summary', label: 'In short', kind: 'long-text' },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'version', label: 'Version', kind: 'number', system: true },
    { name: 'effectiveAt', label: 'Applies from', kind: 'date' },
    {
      name: 'reviewAt',
      label: 'Look at it again',
      kind: 'date',
      optional: true,
    },
  ],
});
