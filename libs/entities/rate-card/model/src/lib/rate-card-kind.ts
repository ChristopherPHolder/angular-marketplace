import { describeKind } from '@marketplace/core/kinds/util';

import type { RateCard } from './rate-card';
import {
  RATE_CARD_STATUSES,
  RATE_CARD_ZONE_OPTIONS,
} from './rate-card-options';

/** Everything the shared views, pages, stores and sources know about rate cards. */
export const RATE_CARD_KIND = describeKind<RateCard>({
  name: 'rate-card',
  plural: 'rate-cards',
  label: 'Rate card',
  labelMany: 'Rate cards',
  icon: 'wallet',
  title: 'name',
  sort: 'name',
  search: ['name', 'carrierName', 'service'],
  statuses: RATE_CARD_STATUSES,
  way: ['draft', 'active', 'retired'],
  look: {
    subtitle: 'carrierName',
    amount: 'base',
    facts: ['base', 'zone', 'leadDays'],
    moment: 'validFrom',
    highlighted: ['service', 'base'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'carrierId',
      label: 'Carrier',
      kind: 'reference',
      to: 'carrier',
      nameField: 'carrierName',
    },
    { name: 'service', label: 'Service', kind: 'text' },
    {
      name: 'zone',
      label: 'Zone',
      kind: 'choice',
      options: RATE_CARD_ZONE_OPTIONS,
    },
    { name: 'base', label: 'Per parcel', kind: 'money' },
    { name: 'perKilo', label: 'Per kilogram', kind: 'money' },
    { name: 'leadDays', label: 'Takes', kind: 'number', unit: 'day' },
    { name: 'validFrom', label: 'Valid from', kind: 'date' },
  ],
});
