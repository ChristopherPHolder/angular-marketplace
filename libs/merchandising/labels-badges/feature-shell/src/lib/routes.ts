import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LabelsBadgesStore } from '@marketplace/merchandising/labels-badges/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Small marks on listings, and who earns them. */
export const routes = pagesOf(
  {
    domain: 'merchandising/labels-badges',
    access: 'permission',
    store: LabelsBadgesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'badges',
      title: 'Badges',
      intro: 'Every badge, what it says and where it appears.',
    },
    {
      page: 'detail',
      name: 'badge',
      title: 'Badge',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'design-a-badge',
      title: 'Design a badge',
      intro: 'Choose a few words and a colour that say something true.',
      submit: 'Save the badge',
      done: 'The badge is ready to be assigned.',
      about: 'listing',
      steps: [
        {
          name: 'Badge',
          schema: {
            fields: [
              {
                name: 'textBadge',
                label: 'Text on the badge',
                type: 'text',
                required: true,
              },
              {
                name: 'colour',
                label: 'Colour',
                type: 'choice',
                required: true,
                options: toOptions(['Green', 'Blue', 'Amber', 'Grey']),
              },
            ],
          },
        },
        {
          name: 'Meaning',
          schema: {
            fields: [
              {
                name: 'promises',
                label: 'What it promises',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'badge-effect',
      title: 'Badge effect',
      intro: 'Whether a badge made people click and buy.',
      views: LISTING_VIEWS,
      all: 'listings',
    },
    {
      page: 'ask',
      name: 'assign-badges-by-rule',
      title: 'Assign badges by rule',
      intro: 'Let listings earn a badge, instead of handing it out.',
      submit: 'Save the rule',
      done: 'Listings get the badge as they qualify.',
      about: 'listing',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              { name: 'badge', label: 'Badge', type: 'text', required: true },
              {
                name: 'condition',
                label: 'Condition',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Sold often',
                  'Newly listed',
                  'Ships in a day',
                  'Highly rated',
                ]),
              },
              {
                name: 'least',
                label: 'At least',
                type: 'number',
                min: 0,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Time',
          schema: {
            fields: [
              {
                name: 'checkAgain',
                label: 'Check again',
                type: 'choice',
                options: toOptions(['Every hour', 'Every day', 'Every week']),
              },
            ],
          },
        },
      ],
    },
  ],
);
