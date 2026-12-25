import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { IncentiveOffersStore } from '@marketplace/commissions/incentive-offers/data-access';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';

/** Fees we give up to win sellers. */
export const routes = pagesOf(
  {
    domain: 'commissions/incentive-offers',
    access: 'permission',
    store: IncentiveOffersStore,
    views: PROMOTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'fee-waivers',
      title: 'Fee waivers',
      intro: 'Waivers running, planned and finished.',
    },
    {
      page: 'detail',
      name: 'fee-waiver',
      title: 'Fee waiver',
    },
    {
      page: 'ask',
      name: 'grant-a-fee-waiver',
      title: 'Grant a fee waiver',
      intro: 'Give a seller a period without fees.',
      submit: 'Grant it',
      done: 'The waiver is active from the start date.',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'whichFees',
                label: 'Which fees',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Commission',
                  'Listing fee',
                  'Monthly plan',
                ]),
              },
            ],
          },
        },
        {
          name: 'Limit',
          schema: {
            fields: [
              { name: 'starts', label: 'Starts', type: 'date', required: true },
              { name: 'ends', label: 'Ends', type: 'date', required: true },
              {
                name: 'highestAmountEuro',
                label: 'Highest amount in euro',
                type: 'number',
                min: 0,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'waiver-cost',
      title: 'Waiver cost',
      intro: 'What the waivers cost and whether the sellers stayed.',
    },
    {
      page: 'ask',
      name: 'target-new-sellers',
      title: 'Target new sellers',
      intro: 'Welcome newcomers with a lighter first month.',
      submit: 'Set up the offer',
      done: 'The offer is planned. Matching sellers see it on joining.',
      steps: [
        {
          name: 'Offer',
          schema: {
            fields: [
              {
                name: 'nameOffer',
                label: 'Name of the offer',
                type: 'text',
                required: true,
              },
              {
                name: 'daysWithoutCommission',
                label: 'Days without commission',
                type: 'number',
                required: true,
                min: 7,
                max: 180,
              },
            ],
          },
        },
        {
          name: 'Who qualifies',
          schema: {
            fields: [
              {
                name: 'sellerKind',
                label: 'Seller kind',
                type: 'choice',
                options: toOptions(['Private', 'Professional', 'Both']),
              },
              { name: 'categories', label: 'Categories', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
