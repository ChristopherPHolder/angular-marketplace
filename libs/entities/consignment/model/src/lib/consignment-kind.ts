import { describeKind } from '@marketplace/core/kinds/util';

import type { Consignment } from './consignment';
import { CONSIGNMENT_STATUSES } from './consignment-options';

/** Everything the shared views, pages, stores and sources know about consignments. */
export const CONSIGNMENT_KIND = describeKind<Consignment>({
  name: 'consignment',
  plural: 'consignments',
  label: 'Consignment',
  labelMany: 'Consignments',
  icon: 'package',
  title: 'title',
  sort: '-receivedAt',
  search: ['title', 'description', 'consignorName'],
  statuses: CONSIGNMENT_STATUSES,
  way: ['offered', 'accepted', 'listed', 'sold'],
  look: {
    subtitle: 'consignorName',
    amount: 'estimate',
    facts: ['pieces', 'commission', 'receivedAt'],
    text: 'description',
    moment: 'receivedAt',
    highlighted: ['pieces'],
  },
  fields: [
    { name: 'title', label: 'What it is', kind: 'text' },
    { name: 'description', label: 'Description', kind: 'long-text' },
    {
      name: 'consignorId',
      label: 'Brought by',
      kind: 'reference',
      to: 'user',
      nameField: 'consignorName',
      isOwner: true,
    },
    { name: 'estimate', label: 'Estimate', kind: 'money' },
    { name: 'reserve', label: 'Not below', kind: 'money', optional: true },
    { name: 'commission', label: 'Our share', kind: 'percentage' },
    { name: 'pieces', label: 'Pieces', kind: 'number' },
    { name: 'receivedAt', label: 'Received', kind: 'date', system: true },
  ],
});
