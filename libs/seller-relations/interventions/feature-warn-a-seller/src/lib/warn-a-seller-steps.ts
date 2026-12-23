import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Warn a seller” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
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
];
