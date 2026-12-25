import { describeKind } from '@marketplace/core/kinds/util';

import type { Market } from './market';
import { MARKET_STATUSES } from './market-options';

/** Everything the shared views, pages, stores and sources know about markets. */
export const MARKET_KIND = describeKind<Market>({
  name: 'market',
  plural: 'markets',
  label: 'Market',
  labelMany: 'Markets',
  icon: 'globe',
  title: 'name',
  sort: 'name',
  search: ['name', 'address', 'clientName', 'country'],
  statuses: MARKET_STATUSES,
  look: {
    avatar: 'logo',
    subtitle: 'address',
    facts: ['clientName', 'listings', 'language'],
    text: 'claim',
    moment: 'publishedAt',
    words: { name: 'claim' },
    highlighted: ['modules', 'listings', 'version'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'clientId',
      label: 'Client',
      kind: 'reference',
      to: 'client',
      nameField: 'clientName',
    },
    { name: 'address', label: 'Web address', kind: 'text' },
    { name: 'logo', label: 'Logo', kind: 'picture', optional: true },
    {
      name: 'claim',
      label: 'In one sentence',
      kind: 'long-text',
      optional: true,
      asks: 'never',
    },
    { name: 'country', label: 'Country', kind: 'text' },
    { name: 'language', label: 'Language', kind: 'text' },
    { name: 'currency', label: 'Currency', kind: 'text' },
    { name: 'blueprint', label: 'Started from', kind: 'text', asks: 'never' },
    { name: 'modules', label: 'Switched on', kind: 'list' },
    { name: 'listings', label: 'Listings', kind: 'number', system: true },
    { name: 'version', label: 'Version', kind: 'number', system: true },
    {
      name: 'publishedAt',
      label: 'Last published',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
