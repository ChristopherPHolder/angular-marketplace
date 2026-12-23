import { FormStep } from '@marketplace/core/forms/util';

/** What “Rotate a secret” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Key',
    schema: {
      fields: [
        { name: 'keyName', label: 'Key name', type: 'text', required: true },
        {
          name: 'oldSecretValid',
          label: 'Old secret valid for how many hours',
          type: 'number',
          required: true,
          min: 0,
          max: 168,
        },
      ],
    },
  },
  {
    name: 'Hand-over',
    schema: {
      fields: [
        {
          name: 'whoGetsNew',
          label: 'Who gets the new secret',
          type: 'email',
          required: true,
        },
      ],
    },
  },
];
