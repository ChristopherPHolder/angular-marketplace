import { FormStep } from '@marketplace/core/forms/util';

/** What “Set label rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set label rules',
    schema: {
      fields: [
        {
          name: 'freeAboveOrder',
          label: 'Free above order value',
          type: 'number',
          min: 0,
          max: 10000,
        },
        {
          name: 'freeDamagedGoods',
          label: 'Free for damaged goods',
          type: 'yes-no',
        },
        {
          name: 'preferredCarrier',
          label: 'Preferred carrier',
          type: 'text',
          required: true,
        },
        {
          name: 'labelValidDays',
          label: 'Label valid for days',
          type: 'number',
          required: true,
          min: 7,
          max: 90,
        },
      ],
    },
  },
];
