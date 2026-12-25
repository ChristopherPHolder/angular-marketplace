import { describeKind } from '@marketplace/core/kinds/util';

import type { Asset } from './asset';
import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  ASSET_STATUSES,
} from './asset-options';

/** Everything the shared views, pages, stores and sources know about things to lend. */
export const ASSET_KIND = describeKind<Asset>({
  name: 'asset',
  plural: 'assets',
  label: 'Thing to lend',
  labelMany: 'Things to lend',
  icon: 'settings',
  title: 'name',
  sort: 'name',
  search: ['name', 'tag', 'storeName'],
  statuses: ASSET_STATUSES,
  look: {
    image: 'picture',
    subtitle: 'tag',
    amount: 'dayRate',
    facts: ['dayRate', 'condition', 'storeName', 'serviceDueAt'],
    highlighted: ['dayRate'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'tag', label: 'Label number', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: ASSET_KIND_OPTIONS,
    },
    {
      name: 'storeId',
      label: 'Kept at',
      kind: 'reference',
      optional: true,
      to: 'store',
      nameField: 'storeName',
    },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    { name: 'dayRate', label: 'Per day', kind: 'money' },
    { name: 'deposit', label: 'Deposit', kind: 'money' },
    {
      name: 'condition',
      label: 'Condition',
      kind: 'choice',
      options: ASSET_CONDITION_OPTIONS,
    },
    {
      name: 'serviceDueAt',
      label: 'Service due',
      kind: 'date',
      optional: true,
    },
  ],
});
