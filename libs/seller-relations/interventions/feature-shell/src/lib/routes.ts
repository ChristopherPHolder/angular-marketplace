import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { InterventionsStore } from '@marketplace/seller-relations/interventions/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Sellers who need a serious word. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/interventions',
    access: 'permission',
    store: InterventionsStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-warnings',
      title: 'Seller warnings',
      intro: 'Open warnings and follow-ups.',
    },
    {
      page: 'detail',
      name: 'seller-warning',
      title: 'Seller warning',
    },
    {
      page: 'ask',
      name: 'warn-a-seller',
      title: 'Warn a seller',
      intro: 'Be specific, so they know what to change.',
      submit: 'Send the warning',
      done: 'The seller has the warning and a date to improve by.',
      about: 'case',
      steps: [
        {
          name: 'Problem',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'wentWrong',
                label: 'What went wrong',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Late delivery',
                  'Many returns',
                  'No replies',
                  'Rule breach',
                ]),
              },
            ],
          },
        },
        {
          name: 'Expectation',
          schema: {
            fields: [
              {
                name: 'hasChange',
                label: 'What has to change',
                type: 'long-text',
                required: true,
              },
              { name: 'by', label: 'By', type: 'date', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'intervention-results',
      title: 'Intervention results',
      intro: 'Whether warnings lead to better selling.',
    },
    {
      page: 'ask',
      name: 'lift-a-suspension',
      title: 'Lift a suspension',
      intro: 'Reopen a shop once the cause is fixed.',
      submit: 'Lift it',
      done: 'The seller can sell again from now.',
      about: 'case',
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
                name: 'hasBeenFixed',
                label: 'What has been fixed',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Watch',
          schema: {
            fields: [
              {
                name: 'reviewAgainAfter',
                label: 'Review again after how many days',
                type: 'number',
                min: 7,
                max: 180,
              },
            ],
          },
        },
      ],
    },
  ],
);
