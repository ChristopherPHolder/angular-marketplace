import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DealersStore } from '@marketplace/wholesale/dealers/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** The businesses that may buy in quantity. */
export const routes = pagesOf(
  {
    domain: 'wholesale/dealers',
    access: 'permission',
    store: DealersStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'dealers',
      title: 'Dealers',
      intro: 'Who sells our goods on, and at which level.',
    },
    {
      page: 'detail',
      name: 'dealer-profile',
      title: 'Dealer profile',
    },
    {
      page: 'create',
      name: 'appoint-a-dealer',
      title: 'Appoint a dealer',
      intro: 'Name the business and who looks after it.',
      submit: 'Appoint them',
      done: 'They are a dealer now. Set their terms next.',
    },
    {
      page: 'overview',
      name: 'dealer-network',
      title: 'Dealer network',
      intro: 'How the network grows and where it thins out.',
    },
    {
      page: 'ask',
      name: 'change-a-dealer-level',
      title: 'Change a dealer level',
      intro: 'A level decides discounts, so say why it changes.',
      submit: 'Change the level',
      done: 'The new level applies from the date you chose.',
      steps: [
        {
          name: 'Dealer',
          schema: {
            fields: [
              {
                name: 'dealerNumber',
                label: 'Dealer number',
                type: 'text',
                required: true,
              },
              {
                name: 'newLevel',
                label: 'New level',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Registered',
                  'Silver',
                  'Gold',
                  'Flagship',
                ]),
              },
            ],
          },
        },
        {
          name: 'When and why',
          schema: {
            fields: [
              {
                name: 'validFrom',
                label: 'Valid from',
                type: 'date',
                required: true,
              },
              {
                name: 'reasonChange',
                label: 'Reason for the change',
                type: 'long-text',
                required: true,
              },
              {
                name: 'tellDealerBy',
                label: 'Tell the dealer by e-mail',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
