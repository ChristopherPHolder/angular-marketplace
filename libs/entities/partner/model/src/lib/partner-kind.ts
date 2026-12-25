import { describeKind } from '@marketplace/core/kinds/util';

import type { Partner } from './partner';
import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  PARTNER_STATUSES,
} from './partner-options';

/** Everything the shared views, pages, stores and sources know about partners. */
export const PARTNER_KIND = describeKind<Partner>({
  name: 'partner',
  plural: 'partners',
  label: 'Partner',
  labelMany: 'Partners',
  icon: 'link',
  title: 'name',
  sort: 'name',
  search: ['name', 'city', 'about'],
  statuses: PARTNER_STATUSES,
  way: ['applied', 'active', 'ended'],
  look: {
    avatar: 'logo',
    subtitle: 'city',
    amount: 'earned',
    facts: ['kind', 'level', 'orders'],
    text: 'about',
    moment: 'joinedAt',
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'logo', label: 'Logo', kind: 'picture', optional: true },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: PARTNER_KIND_OPTIONS,
    },
    {
      name: 'level',
      label: 'Level',
      kind: 'choice',
      options: PARTNER_LEVEL_OPTIONS,
    },
    {
      name: 'userId',
      label: 'Who it is',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    {
      name: 'email',
      label: 'Email',
      kind: 'text',
      optional: true,
      asks: 'email',
    },
    { name: 'website', label: 'Website', kind: 'text', optional: true },
    { name: 'city', label: 'City', kind: 'text' },
    { name: 'country', label: 'Country', kind: 'text' },
    { name: 'about', label: 'About', kind: 'long-text' },
    {
      name: 'commission',
      label: 'Share of a sale',
      kind: 'percentage',
      optional: true,
    },
    {
      name: 'orders',
      label: 'Orders',
      kind: 'number',
      optional: true,
      system: true,
    },
    {
      name: 'earned',
      label: 'Earned',
      kind: 'money',
      optional: true,
      system: true,
    },
    {
      name: 'paid',
      label: 'Paid',
      kind: 'money',
      optional: true,
      system: true,
    },
    { name: 'joinedAt', label: 'Partner since', kind: 'date', system: true },
  ],
});
