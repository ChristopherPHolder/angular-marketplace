import { describeKind } from '@marketplace/core/kinds/util';

import type { Client } from './client';
import { CLIENT_PACKAGE_OPTIONS, CLIENT_STATUSES } from './client-options';

/** Everything the shared views, pages, stores and sources know about clients. */
export const CLIENT_KIND = describeKind<Client>({
  name: 'client',
  plural: 'clients',
  label: 'Client',
  labelMany: 'Clients',
  icon: 'store',
  title: 'name',
  sort: 'name',
  search: ['name', 'contactName', 'contactEmail', 'country'],
  statuses: CLIENT_STATUSES,
  way: ['trial', 'active', 'ended'],
  look: {
    avatar: 'logo',
    subtitle: 'contactName',
    amount: 'monthlyFee',
    facts: ['package', 'markets', 'renewsAt'],
    moment: 'renewsAt',
    highlighted: ['usage'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'logo', label: 'Logo', kind: 'picture', optional: true },
    { name: 'contactName', label: 'Contact', kind: 'text' },
    { name: 'contactEmail', label: 'Email', kind: 'text', asks: 'email' },
    { name: 'country', label: 'Country', kind: 'text' },
    {
      name: 'package',
      label: 'Package',
      kind: 'choice',
      options: CLIENT_PACKAGE_OPTIONS,
    },
    { name: 'monthlyFee', label: 'Monthly fee', kind: 'money' },
    { name: 'markets', label: 'Markets', kind: 'number', system: true },
    {
      name: 'usage',
      label: 'Of its limits used',
      kind: 'percentage',
      system: true,
    },
    { name: 'signedAt', label: 'Client since', kind: 'date', system: true },
    { name: 'renewsAt', label: 'Renews', kind: 'date' },
  ],
});
