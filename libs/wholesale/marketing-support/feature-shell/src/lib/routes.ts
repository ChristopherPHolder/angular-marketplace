import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MarketingSupportStore } from '@marketplace/wholesale/marketing-support/data-access';
import { BUDGET_VIEWS } from '@marketplace/entities/budget/ui';

/** Money and material for dealers who advertise with us. */
export const routes = pagesOf(
  {
    domain: 'wholesale/marketing-support',
    access: 'permission',
    store: MarketingSupportStore,
    views: BUDGET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'co-marketing-funds',
      title: 'Co-marketing funds',
      intro: 'What each dealer may spend and what is used up.',
    },
    {
      page: 'detail',
      name: 'co-marketing-request',
      title: 'Co-marketing request',
    },
    {
      page: 'ask',
      name: 'claim-marketing-funds',
      title: 'Claim marketing funds',
      intro: 'Show what you ran, and we pay our share.',
      submit: 'Claim the money',
      done: 'Your claim is in. We pay once we have checked the receipts.',
      steps: [
        {
          name: 'Activity',
          schema: {
            fields: [
              {
                name: 'did',
                label: 'What you did',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Print advert',
                  'Online campaign',
                  'Shop window',
                  'Fair stand',
                ]),
              },
              {
                name: 'dateRan',
                label: 'Date it ran',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Proof',
          schema: {
            fields: [
              {
                name: 'amountSpentEuro',
                label: 'Amount spent in euro',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              {
                name: 'linkReceiptsPictures',
                label: 'Link to receipts and pictures',
                type: 'link',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fund-usage',
      title: 'Fund usage',
      intro: 'How much of the funds is used, and what it brought.',
    },
    {
      page: 'ask',
      name: 'share-dealer-materials',
      title: 'Share dealer materials',
      intro: 'Send out pictures and texts so every shop shows the same.',
      submit: 'Share the files',
      done: 'Dealers you chose can download them now.',
      steps: [
        {
          name: 'Files',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'linkFiles',
                label: 'Link to the files',
                type: 'link',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Who and how long',
          schema: {
            fields: [
              {
                name: 'dealerLevels',
                label: 'Dealer levels',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Registered',
                  'Silver',
                  'Gold',
                  'Flagship',
                ]),
              },
              { name: 'usableUntil', label: 'Usable until', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
