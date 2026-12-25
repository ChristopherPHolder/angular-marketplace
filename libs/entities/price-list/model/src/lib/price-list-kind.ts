import { describeKind } from '@marketplace/core/kinds/util';

import type { PriceList } from './price-list';
import { PRICE_LIST_STATUSES } from './price-list-options';

/** Everything the shared views, pages, stores and sources know about price lists. */
export const PRICE_LIST_KIND = describeKind<PriceList>({
  name: 'price-list',
  plural: 'price-lists',
  label: 'Price list',
  labelMany: 'Price lists',
  icon: 'tag',
  title: 'name',
  sort: 'name',
  search: ['name', 'companyName'],
  statuses: PRICE_LIST_STATUSES,
  look: {
    subtitle: 'companyName',
    facts: ['discount', 'validFrom', 'validUntil'],
    moment: 'validFrom',
    highlighted: ['discount', 'entries'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'companyId',
      label: 'For',
      kind: 'reference',
      optional: true,
      to: 'company',
      nameField: 'companyName',
    },
    { name: 'discount', label: 'Off the list price', kind: 'percentage' },
    { name: 'validFrom', label: 'Valid from', kind: 'date' },
    { name: 'validUntil', label: 'Valid until', kind: 'date', optional: true },
    {
      name: 'entries',
      label: 'Prices',
      kind: 'items',
      fields: [
        { name: 'product', label: 'Product', kind: 'text' },
        { name: 'price', label: 'Price', kind: 'money' },
        { name: 'from', label: 'From how many', kind: 'number' },
      ],
    },
  ],
});
