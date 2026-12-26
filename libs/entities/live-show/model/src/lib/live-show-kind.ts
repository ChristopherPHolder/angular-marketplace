import { describeKind } from '@marketplace/core/kinds/util';

import type { LiveShow } from './live-show';
import { LIVE_SHOW_STATUSES } from './live-show-options';

/** Everything the shared views, pages, stores and sources know about live shows. */
export const LIVE_SHOW_KIND = describeKind<LiveShow>({
  name: 'live-show',
  plural: 'live-shows',
  label: 'Live show',
  labelMany: 'Live shows',
  icon: 'video',
  title: 'title',
  sort: '-startsAt',
  search: ['title', 'description', 'userName'],
  statuses: LIVE_SHOW_STATUSES,
  way: ['scheduled', 'live', 'ended'],
  look: {
    image: 'cover',
    subtitle: 'userName',
    facts: ['startsAt', 'minutes', 'viewers'],
    text: 'description',
    moment: 'startsAt',
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    {
      name: 'description',
      label: 'What it is about',
      kind: 'long-text',
      optional: true,
    },
    {
      name: 'userId',
      label: 'Host',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'cover', label: 'Cover', kind: 'picture', optional: true },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    {
      name: 'minutes',
      label: 'Planned length',
      kind: 'number',
      unit: 'minute',
    },
    { name: 'listingIds', label: 'Shown listings', kind: 'list' },
    { name: 'chat', label: 'Chat open', kind: 'flag' },
    { name: 'viewers', label: 'Viewers', kind: 'number', system: true },
  ],
});
