import { describeKind } from '@marketplace/core/kinds/util';

import type { Contract } from './contract';
import { CONTRACT_KIND_OPTIONS, CONTRACT_STATUSES } from './contract-options';

/** Everything the shared views, pages, stores and sources know about contracts. */
export const CONTRACT_KIND = describeKind<Contract>({
  name: 'contract',
  plural: 'contracts',
  label: 'Contract',
  labelMany: 'Contracts',
  icon: 'file',
  title: 'title',
  sort: 'endsAt',
  search: ['title', 'number', 'companyName', 'ownerName'],
  statuses: CONTRACT_STATUSES,
  way: ['draft', 'review', 'signed', 'ended'],
  look: {
    subtitle: 'companyName',
    amount: 'value',
    facts: ['value', 'kind', 'endsAt'],
    moment: 'startsAt',
    highlighted: ['value', 'endsAt'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'number', label: 'Contract number', kind: 'text', system: true },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: CONTRACT_KIND_OPTIONS,
    },
    {
      name: 'companyId',
      label: 'With',
      kind: 'reference',
      to: 'company',
      nameField: 'companyName',
    },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'value', label: 'Worth', kind: 'money' },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'endsAt', label: 'Ends', kind: 'date' },
    { name: 'noticeDays', label: 'Notice', kind: 'number', unit: 'day' },
    { name: 'renews', label: 'Renews by itself', kind: 'flag' },
  ],
});
