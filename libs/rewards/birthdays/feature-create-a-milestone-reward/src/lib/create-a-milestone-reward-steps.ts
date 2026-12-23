import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create a milestone reward” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Occasion',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'answerFor',
          label: 'For',
          type: 'choice',
          required: true,
          options: toOptions([
            'Birthday',
            'First anniversary',
            'Tenth order',
            'Hundredth sale',
          ]),
        },
      ],
    },
  },
  {
    name: 'Present',
    schema: {
      fields: [
        {
          name: 'points',
          label: 'Points',
          type: 'number',
          min: 0,
          max: 100000,
        },
        {
          name: 'voucherValue',
          label: 'Voucher value',
          type: 'number',
          min: 0,
          max: 500,
        },
        {
          name: 'validDays',
          label: 'Valid for days',
          type: 'number',
          required: true,
          min: 1,
          max: 365,
        },
      ],
    },
  },
];
