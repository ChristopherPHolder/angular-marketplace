import { describeKind } from '@marketplace/core/kinds/util';

import type { Company } from './company';
import { COMPANY_INDUSTRY_OPTIONS, COMPANY_STATUSES } from './company-options';

/** Everything the shared views, pages, stores and sources know about companies. */
export const COMPANY_KIND = describeKind<Company>({
  name: 'company',
  plural: 'companies',
  label: 'Company',
  labelMany: 'Companies',
  icon: 'store',
  title: 'name',
  sort: 'name',
  search: ['name', 'number', 'city', 'contactName'],
  statuses: COMPANY_STATUSES,
  way: ['prospect', 'active', 'ended'],
  look: {
    avatar: 'logo',
    subtitle: 'contactName',
    facts: ['industry', 'managerName', 'since'],
    text: 'note',
    moment: 'since',
    highlighted: ['number', 'contactName', 'city'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'number', label: 'Company number', kind: 'text', system: true },
    { name: 'taxNumber', label: 'Tax number', kind: 'text', optional: true },
    { name: 'logo', label: 'Logo', kind: 'picture', optional: true },
    {
      name: 'industry',
      label: 'Industry',
      kind: 'choice',
      options: COMPANY_INDUSTRY_OPTIONS,
    },
    {
      name: 'contactId',
      label: 'Contact',
      kind: 'reference',
      to: 'user',
      nameField: 'contactName',
      isOwner: true,
    },
    {
      name: 'managerId',
      label: 'Looked after by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'managerName',
      isOwner: true,
    },
    { name: 'memberIds', label: 'Who acts for them', kind: 'list', to: 'user' },
    {
      name: 'addressId',
      label: 'Address',
      kind: 'reference',
      optional: true,
      to: 'address',
      nameField: 'addressName',
    },
    { name: 'city', label: 'City', kind: 'text' },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'since', label: 'With us since', kind: 'date', system: true },
  ],
});
