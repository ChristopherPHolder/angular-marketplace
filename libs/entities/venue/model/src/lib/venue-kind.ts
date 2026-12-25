import { describeKind } from '@marketplace/core/kinds/util';
import { readHallPlan } from '@marketplace/toolkit/hall-plan';
import type { Venue } from './venue';
import { VENUE_KIND_OPTIONS, VENUE_STATUSES } from './venue-options';

/** Everything the shared views, pages, stores and sources know about halls. */
export const VENUE_KIND = describeKind<Venue>({
  name: 'venue',
  plural: 'venues',
  label: 'Hall',
  labelMany: 'Halls',
  icon: 'map-pin',
  title: 'name',
  sort: 'name',
  search: ['name', 'city', 'description'],
  statuses: VENUE_STATUSES,
  look: {
    image: 'picture',
    subtitle: 'city',
    facts: ['kind', 'city', 'capacity'],
    text: 'description',
    moment: 'updatedAt',
    highlighted: ['capacity'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: VENUE_KIND_OPTIONS,
    },
    { name: 'city', label: 'City', kind: 'text' },
    {
      name: 'addressId',
      label: 'Address',
      kind: 'reference',
      optional: true,
      to: 'address',
      nameField: 'addressName',
    },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    {
      name: 'description',
      label: 'About this hall',
      kind: 'long-text',
      optional: true,
    },
    { name: 'plan', label: 'Seating plan', kind: 'format', read: readHallPlan },
    { name: 'rooms', label: 'Rooms', kind: 'list' },
    { name: 'access', label: 'For everybody', kind: 'list' },
    { name: 'capacity', label: 'People', kind: 'number', system: true },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
