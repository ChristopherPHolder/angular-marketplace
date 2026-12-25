import { describeKind } from '@marketplace/core/kinds/util';

import type { Season } from './season';
import { SEASON_STATUSES } from './season-options';

/** Everything the shared views, pages, stores and sources know about season tickets. */
export const SEASON_KIND = describeKind<Season>({
  name: 'season',
  plural: 'seasons',
  label: 'Season ticket',
  labelMany: 'Season tickets',
  icon: 'bookmark',
  title: 'name',
  sort: '-startsAt',
  search: ['name', 'description', 'venueName'],
  statuses: SEASON_STATUSES,
  way: ['draft', 'on-sale', 'ended'],
  look: {
    subtitle: 'venueName',
    facts: ['venueName', 'discount', 'endsAt'],
    text: 'description',
    moment: 'startsAt',
    highlighted: ['eventIds'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'venueId',
      label: 'Where',
      kind: 'reference',
      to: 'venue',
      nameField: 'venueName',
    },
    {
      name: 'description',
      label: 'What you get',
      kind: 'long-text',
      optional: true,
    },
    { name: 'eventIds', label: 'Events', kind: 'list', to: 'venue-event' },
    { name: 'discount', label: 'Less than single tickets', kind: 'percentage' },
    { name: 'atMost', label: 'At most', kind: 'number', optional: true },
    { name: 'sold', label: 'Sold', kind: 'number', system: true },
    { name: 'startsAt', label: 'Sold from', kind: 'date' },
    { name: 'endsAt', label: 'Sold until', kind: 'date' },
    {
      name: 'keepSeatUntil',
      label: 'Keep your seat until',
      kind: 'date',
      optional: true,
    },
  ],
});
