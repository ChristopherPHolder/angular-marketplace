import { pagesOf } from '@marketplace/core/kinds/feature';
import { DamageStore } from '@marketplace/rentals/damage/data-access';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Damage found, what it costs, and who pays. */
export const routes = pagesOf(
  {
    domain: 'rentals/damage',
    access: 'signed-in',
    store: DamageStore,
    views: CLAIM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'damage-reports',
      title: 'Damage reports',
      intro: 'Every report of damage, open ones first.',
    },
    {
      page: 'detail',
      name: 'damage-report',
      title: 'Damage report',
    },
    {
      page: 'create',
      name: 'report-damage',
      title: 'Report damage',
      intro: 'Describe what broke, with pictures if you have them.',
      submit: 'Send the report',
      done: 'The report is filed.',
      about: 'order',
    },
    {
      page: 'overview',
      name: 'damage-cost',
      title: 'Damage cost',
      intro: 'What damage costs, by asset and by month.',
      notes: [
        {
          heading: 'Same spot again',
          text: 'When one part breaks often, the fault may be in the design. Ask the maker.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'charge-for-damage',
      title: 'Charge for damage',
      intro: 'Bill the renter for what insurance does not cover.',
      submit: 'Send the charge',
      done: 'The renter gets the charge with the pictures.',
      steps: [
        {
          name: 'Charge',
          schema: {
            fields: [
              {
                name: 'damageReportNumber',
                label: 'Damage report number',
                type: 'text',
                required: true,
              },
              {
                name: 'amountCharge',
                label: 'Amount to charge',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              {
                name: 'explanationRenter',
                label: 'Explanation for the renter',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
