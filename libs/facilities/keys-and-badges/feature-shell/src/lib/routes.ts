import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { KeysAndBadgesStore } from '@marketplace/facilities/keys-and-badges/data-access';
import { ASSET_VIEWS } from '@marketplace/entities/asset/ui';

/** Who can open which door. */
export const routes = pagesOf(
  {
    domain: 'facilities/keys-and-badges',
    access: 'permission',
    store: KeysAndBadgesStore,
    views: ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'access-badges',
      title: 'Access badges',
      intro: 'Badges and keys, with their holders.',
    },
    {
      page: 'detail',
      name: 'access-badge',
      title: 'Access badge',
    },
    {
      page: 'ask',
      name: 'issue-a-badge',
      title: 'Issue a badge',
      intro: 'Give somebody access to the doors they need.',
      submit: 'Issue it',
      done: 'The badge is active.',
      about: 'user',
      steps: [
        {
          name: 'Badge',
          schema: {
            fields: [
              {
                name: 'holderName',
                label: 'Holder name',
                type: 'text',
                required: true,
              },
              {
                name: 'badgeNumber',
                label: 'Badge number',
                type: 'text',
                required: true,
              },
              {
                name: 'accessLevel',
                label: 'Access level',
                type: 'choice',
                required: true,
                options: toOptions(['Office', 'Warehouse', 'Everywhere']),
              },
              { name: 'validUntil', label: 'Valid until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'badge-holdings',
      title: 'Badge holdings',
      intro: 'How many badges are out, and who has several.',
      notes: [
        {
          heading: 'Leavers',
          text: 'Collect badges on the last day. Old ones are the weak door.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'report-a-lost-badge',
      title: 'Report a lost badge',
      intro: 'Say so at once, and it stops opening doors.',
      submit: 'Block it',
      done: 'The badge is blocked.',
      about: 'user',
      steps: [
        {
          name: 'Lost',
          schema: {
            fields: [
              {
                name: 'numberBadge',
                label: 'Number on the badge',
                type: 'text',
                required: true,
              },
              { name: 'lastSeen', label: 'Last seen', type: 'date' },
              {
                name: 'whereMayHave',
                label: 'Where you may have lost it',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);
