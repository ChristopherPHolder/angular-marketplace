import { describeKind } from '@marketplace/core/kinds/util';

import type { Store } from './store';
import { STORE_STATUSES } from './store-options';

/** Everything the shared views, pages, stores and sources know about stores. */
export const STORE_KIND = describeKind<Store>({
  name: 'store',
  plural: 'stores',
  label: 'Store',
  labelMany: 'Stores',
  icon: 'store',
  title: 'name',
  sort: 'name',
  search: ['name', 'street', 'city', 'services'],
  statuses: STORE_STATUSES,
  way: ['planned', 'open', 'on-a-break'],
  look: {
    image: 'picture',
    subtitle: 'city',
    facts: ['managerName', 'phone', 'area'],
    text: 'note',
    moment: 'openedAt',
    highlighted: ['street', 'city', 'services'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    {
      name: 'managerId',
      label: 'Run by',
      kind: 'reference',
      to: 'user',
      nameField: 'managerName',
      isOwner: true,
    },
    { name: 'street', label: 'Street and number', kind: 'text' },
    { name: 'postalCode', label: 'Postal code', kind: 'text' },
    { name: 'city', label: 'City', kind: 'text' },
    { name: 'country', label: 'Country', kind: 'text' },
    { name: 'phone', label: 'Phone', kind: 'text', asks: 'phone' },
    { name: 'coordinates', label: 'On the map', kind: 'coordinates' },
    {
      name: 'hours',
      label: 'Opening hours',
      kind: 'items',
      fields: [
        { name: 'weekday', label: 'Day of the week', kind: 'number' },
        { name: 'opens', label: 'Opens', kind: 'text' },
        { name: 'closes', label: 'Closes', kind: 'text' },
      ],
    },
    {
      name: 'closures',
      label: 'Also closed',
      kind: 'items',
      fields: [
        { name: 'from', label: 'From', kind: 'text' },
        { name: 'until', label: 'Until', kind: 'text', optional: true },
        { name: 'reason', label: 'Why', kind: 'text' },
      ],
    },
    { name: 'timeZone', label: 'Time zone', kind: 'text' },
    { name: 'services', label: 'What people can do there', kind: 'list' },
    { name: 'area', label: 'Square meters', kind: 'number' },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'openedAt', label: 'Open since', kind: 'date', optional: true },
  ],
});
