import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/commissions/home/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** What the marketplace earns on each sale. */
export const routes = pagesOf(
  {
    domain: 'commissions/home',
    access: 'permission',
    store: HomeStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'commission-lines',
      title: 'Commission lines',
      intro: 'Each rule that takes a share, and what it applies to.',
    },
    {
      page: 'detail',
      name: 'commission-line',
      title: 'Commission line',
    },
    {
      page: 'ask',
      name: 'adjust-a-commission',
      title: 'Adjust a commission',
      intro: 'Fix one amount without touching the rule.',
      submit: 'Adjust it',
      done: 'The correction is booked and shown to the seller.',
      steps: [
        {
          name: 'Sale',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'newCommissionEuro',
                label: 'New commission in euro',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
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
                type: 'choice',
                required: true,
                options: toOptions([
                  'Agreed discount',
                  'Wrong category',
                  'Return',
                  'Goodwill',
                ]),
              },
              {
                name: 'noteSeller',
                label: 'Note for the seller',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'take-rate-overview',
      title: 'Take rate overview',
      intro: 'What we keep of every hundred euro, and where it differs.',
    },
    {
      page: 'ask',
      name: 'correct-commissions-in-bulk',
      title: 'Correct commissions in bulk',
      intro: 'When a rate was wrong, repair every sale it touched.',
      submit: 'Correct them',
      done: 'The corrections are queued. You get a summary when they are booked.',
      steps: [
        {
          name: 'Range',
          schema: {
            fields: [
              {
                name: 'soldFrom',
                label: 'Sold from',
                type: 'date',
                required: true,
              },
              {
                name: 'soldUntil',
                label: 'Sold until',
                type: 'date',
                required: true,
              },
              {
                name: 'categoryConcerned',
                label: 'Category concerned',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Correction',
          schema: {
            fields: [
              {
                name: 'rightRatePercent',
                label: 'Right rate in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 50,
              },
              {
                name: 'explainMistake',
                label: 'Explain the mistake',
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
