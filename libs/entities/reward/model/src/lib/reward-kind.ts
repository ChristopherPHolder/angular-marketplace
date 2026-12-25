import { describeKind } from '@marketplace/core/kinds/util';

import type { Reward } from './reward';
import { REWARD_KIND_OPTIONS, REWARD_STATUSES } from './reward-options';

/** Everything the shared views, pages, stores and sources know about rewards. */
export const REWARD_KIND = describeKind<Reward>({
  name: 'reward',
  plural: 'rewards',
  label: 'Reward',
  labelMany: 'Rewards',
  icon: 'tag',
  title: 'title',
  sort: 'points',
  search: ['title', 'description'],
  statuses: REWARD_STATUSES,
  way: ['draft', 'offered', 'gone'],
  look: {
    image: 'picture',
    facts: ['points', 'kind', 'stock'],
    text: 'description',
    moment: 'endsAt',
    highlighted: ['points', 'redeemed'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    {
      name: 'description',
      label: 'What you get',
      kind: 'long-text',
      optional: true,
    },
    { name: 'points', label: 'Points needed', kind: 'number' },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: REWARD_KIND_OPTIONS,
    },
    { name: 'stock', label: 'Left', kind: 'number' },
    { name: 'redeemed', label: 'Redeemed', kind: 'number', system: true },
    { name: 'endsAt', label: 'Ends', kind: 'date', optional: true },
  ],
});
