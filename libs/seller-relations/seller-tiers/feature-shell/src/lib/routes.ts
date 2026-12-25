import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellerTiersStore } from '@marketplace/seller-relations/seller-tiers/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** Levels that reward good selling. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/seller-tiers',
    access: 'permission',
    store: SellerTiersStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-levels',
      title: 'Seller levels',
      intro: 'The levels and what each asks and gives.',
    },
    {
      page: 'detail',
      name: 'seller-level',
      title: 'Seller level',
    },
    {
      page: 'create',
      name: 'define-a-seller-level',
      title: 'Define a seller level',
      intro: 'Say what earns it and what it is worth.',
      submit: 'Save the level',
      done: 'The level is saved.',
    },
    {
      page: 'overview',
      name: 'level-distribution',
      title: 'Level distribution',
      intro: 'How many sellers sit on each level and who is about to move.',
    },
    {
      page: 'ask',
      name: 'grant-a-level-exception',
      title: 'Grant a level exception',
      intro: 'Sometimes a bad month has a good reason.',
      submit: 'Grant it',
      done: 'The seller keeps the level until the date you set.',
      steps: [
        {
          name: 'Seller',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'levelKeep',
                label: 'Level to keep',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
              { name: 'until', label: 'Until', type: 'date', required: true },
            ],
          },
        },
      ],
    },
  ],
);
