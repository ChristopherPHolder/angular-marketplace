import { pagesOf } from '@marketplace/core/kinds/feature';
import { LoansStore } from '@marketplace/treasury/loans/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Money borrowed and on what terms. */
export const routes = pagesOf(
  {
    domain: 'treasury/loans',
    access: 'permission',
    store: LoansStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'credit-facilities',
      title: 'Credit facilities',
      intro: 'Loans and credit lines.',
    },
    {
      page: 'detail',
      name: 'credit-facility',
      title: 'Credit facility',
    },
    {
      page: 'create',
      name: 'record-a-facility',
      title: 'Record a facility',
      intro: 'Enter a new loan or credit line.',
      submit: 'Record it',
      done: 'The facility is on record.',
    },
    {
      page: 'overview',
      name: 'debt-overview',
      title: 'Debt overview',
      intro: 'What we owe and when it falls due.',
      notes: [
        {
          heading: 'Covenants',
          text: 'Check the bank’s conditions every quarter, not at year end.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'draw-on-a-facility',
      title: 'Draw on a facility',
      intro: 'Take money from an agreed credit line.',
      submit: 'Request the drawing',
      done: 'The request is sent to the bank.',
      steps: [
        {
          name: 'Drawing',
          schema: {
            fields: [
              {
                name: 'facilityName',
                label: 'Facility name',
                type: 'text',
                required: true,
              },
              {
                name: 'amountDraw',
                label: 'Amount to draw',
                type: 'number',
                required: true,
                min: 1,
                max: 100000000,
              },
              {
                name: 'needed',
                label: 'Needed on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
