import { describeKind } from '@marketplace/core/kinds/util';

import type { Address } from './address';
import { ADDRESS_USE_OPTIONS } from './address-options';

/** Everything the shared views, pages, stores and sources know about addresses. */
export const ADDRESS_KIND = describeKind<Address>({
  name: 'address',
  plural: 'addresses',
  label: 'Address',
  labelMany: 'Addresses',
  icon: 'map-pin',
  title: '{street}, {city}',
  sort: 'label',
  search: ['label', 'recipient', 'street', 'postalCode', 'city'],
  look: {
    subtitle: 'label',
    facts: ['use', 'recipient', 'postalCode'],
    text: 'instructions',
    highlighted: ['preferred'],
  },
  fields: [
    { name: 'label', label: 'Name of this address', kind: 'text' },
    {
      name: 'userId',
      label: 'Belongs to',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'recipient', label: 'Recipient', kind: 'text' },
    { name: 'street', label: 'Street and number', kind: 'text' },
    {
      name: 'extra',
      label: 'Floor, door or company',
      kind: 'text',
      optional: true,
    },
    { name: 'postalCode', label: 'Postal code', kind: 'text' },
    { name: 'city', label: 'City', kind: 'text' },
    { name: 'country', label: 'Country', kind: 'text' },
    {
      name: 'phone',
      label: 'Phone',
      kind: 'text',
      optional: true,
      asks: 'phone',
    },
    {
      name: 'coordinates',
      label: 'On the map',
      kind: 'coordinates',
      optional: true,
    },
    {
      name: 'use',
      label: 'Used for',
      kind: 'choice',
      options: ADDRESS_USE_OPTIONS,
    },
    { name: 'preferred', label: 'Preferred', kind: 'flag' },
    {
      name: 'instructions',
      label: 'For the driver',
      kind: 'text',
      optional: true,
    },
  ],
});
