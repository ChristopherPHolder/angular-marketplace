import { describeKind } from '@marketplace/core/kinds/util';

import type { Supplier } from './supplier';
import { SUPPLIER_STATUSES } from './supplier-options';

/** Everything the shared views, pages, stores and sources know about suppliers. */
export const SUPPLIER_KIND = describeKind<Supplier>({
  name: 'supplier',
  plural: 'suppliers',
  label: 'Supplier',
  labelMany: 'Suppliers',
  icon: 'truck',
  title: 'name',
  sort: 'name',
  search: ['name', 'number', 'contactName', 'city', 'goods'],
  statuses: SUPPLIER_STATUSES,
  look: {
    avatar: 'logo',
    subtitle: 'contactName',
    facts: ['city', 'deliveryDays', 'onTime'],
    text: 'note',
    moment: 'since',
    highlighted: ['goods'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'number', label: 'Supplier number', kind: 'text', system: true },
    { name: 'logo', label: 'Logo', kind: 'picture', optional: true },
    { name: 'contactName', label: 'Contact', kind: 'text' },
    { name: 'email', label: 'Email', kind: 'text', asks: 'email' },
    {
      name: 'phone',
      label: 'Phone',
      kind: 'text',
      optional: true,
      asks: 'phone',
    },
    { name: 'street', label: 'Street and number', kind: 'text' },
    { name: 'city', label: 'City', kind: 'text' },
    { name: 'country', label: 'Country', kind: 'text' },
    { name: 'goods', label: 'What they sell', kind: 'list' },
    { name: 'minimumOrder', label: 'Smallest order', kind: 'money' },
    {
      name: 'deliveryDays',
      label: 'Delivers within',
      kind: 'number',
      unit: 'day',
    },
    { name: 'paymentDays', label: 'Paid within', kind: 'number', unit: 'day' },
    { name: 'onTime', label: 'On time', kind: 'percentage', system: true },
    { name: 'faulty', label: 'Faulty', kind: 'percentage', system: true },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'since', label: 'Supplier since', kind: 'date', system: true },
  ],
});
