import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RestrictionsStore } from '@marketplace/cross-border/restrictions/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** What may not be sold where. */
export const routes = pagesOf(
  {
    domain: 'cross-border/restrictions',
    access: 'permission',
    store: RestrictionsStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'trade-restrictions',
      title: 'Trade restrictions',
      intro: 'Bans and licences by country.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'detail',
      name: 'trade-restriction',
      title: 'Trade restriction',
    },
    {
      page: 'ask',
      name: 'add-a-restriction',
      title: 'Add a restriction',
      intro: 'Stop a sale before it becomes a problem.',
      submit: 'Add it',
      done: 'The restriction is drafted for legal.',
      steps: [
        {
          name: 'Restriction',
          schema: {
            fields: [
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              {
                name: 'restricted',
                label: 'What is restricted',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Legal',
          schema: {
            fields: [
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Banned',
                  'Needs a licence',
                  'Age limit',
                  'Special labelling',
                ]),
              },
              { name: 'source', label: 'Source', type: 'link' },
              { name: 'from', label: 'From', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'blocked-demand',
      title: 'Blocked demand',
      intro: 'What buyers wanted and could not buy.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'ask',
      name: 'request-a-license-check',
      title: 'Request a license check',
      intro: 'Ask before guessing whether you may sell it.',
      submit: 'Ask for the check',
      done: 'Legal answers within three days.',
      steps: [
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'destination',
                label: 'Destination',
                type: 'text',
                required: true,
              },
              {
                name: 'knowAbout',
                label: 'What you know about it',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
