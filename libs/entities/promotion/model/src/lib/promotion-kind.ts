import { describeKind } from '@marketplace/core/kinds/util';

import type { Promotion } from './promotion';
import {
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
} from './promotion-options';

/** Everything the shared views, pages, stores and sources know about promotions. */
export const PROMOTION_KIND = describeKind<Promotion>({
  name: 'promotion',
  plural: 'promotions',
  label: 'Promotion',
  labelMany: 'Promotions',
  icon: 'gift',
  title: 'name',
  sort: 'endsAt',
  search: ['name', 'code', 'terms'],
  statuses: PROMOTION_STATUSES,
  way: ['draft', 'planned', 'active', 'ended'],
  look: {
    subtitle: 'code',
    facts: ['kind', 'used', 'endsAt'],
    text: 'terms',
    moment: 'endsAt',
    highlighted: ['code', 'percentage', 'amount', 'minimum'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'sellerId',
      label: 'Seller',
      kind: 'reference',
      optional: true,
      to: 'seller',
      nameField: 'sellerName',
      home: 'listing/sellers',
    },
    { name: 'code', label: 'Code', kind: 'text', optional: true },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: PROMOTION_KIND_OPTIONS,
    },
    { name: 'percentage', label: 'Off', kind: 'percentage', optional: true },
    { name: 'amount', label: 'Amount off', kind: 'money', optional: true },
    { name: 'minimum', label: 'From', kind: 'money', optional: true },
    { name: 'terms', label: 'Terms', kind: 'long-text', optional: true },
    { name: 'used', label: 'Used', kind: 'number', system: true },
    { name: 'limit', label: 'Limit', kind: 'number', optional: true },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'endsAt', label: 'Ends', kind: 'date' },
  ],
});
