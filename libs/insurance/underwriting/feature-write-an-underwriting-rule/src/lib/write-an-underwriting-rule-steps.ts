import { FormStep } from '@marketplace/core/forms/util';

/** What “Write an underwriting rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rule',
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
          name: 'appliesProduct',
          label: 'Applies to product',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Condition',
    schema: {
      fields: [
        {
          name: 'referWhenValue',
          label: 'Refer when value above',
          type: 'number',
          min: 0,
          max: 10000000,
        },
        {
          name: 'referWhenEarlier',
          label: 'Refer when earlier claims at least',
          type: 'number',
          min: 0,
          max: 20,
        },
        { name: 'declineOutright', label: 'Decline outright', type: 'yes-no' },
      ],
    },
  },
];
