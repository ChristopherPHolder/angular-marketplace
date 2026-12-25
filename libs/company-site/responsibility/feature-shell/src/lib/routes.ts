import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ResponsibilityStore } from '@marketplace/company-site/responsibility/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** What the company does about its mark on the world. */
export const routes = pagesOf(
  {
    domain: 'company-site/responsibility',
    store: ResponsibilityStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'responsibility',
      title: 'Responsibility',
      intro: 'Where we stand on our goals.',
      notes: [
        {
          heading: 'Honest numbers',
          text: 'We publish a figure also when it got worse, and say why.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'footprint-calculator',
      title: 'Footprint calculator',
      intro:
        'What a purchase nearby saves compared with a delivery from far away.',
      submit: 'Work it out',
      done: 'We send you the result by email.',
      steps: [
        {
          name: 'Your purchase',
          schema: {
            fields: [
              {
                name: 'kindThing',
                label: 'Kind of thing',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Furniture',
                  'Bicycle',
                  'Electronics',
                  'Clothing',
                ]),
              },
              {
                name: 'distanceKilometres',
                label: 'Distance in kilometres',
                type: 'number',
                required: true,
                min: 0,
                max: 20000,
              },
              { name: 'boughtUsed', label: 'Bought used', type: 'yes-no' },
            ],
          },
        },
        {
          name: 'Where to',
          schema: {
            fields: [
              {
                name: 'email',
                label: 'Your email',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
