import { FormStep } from '@marketplace/core/forms/util';

/** What “Rotate credentials” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Connection',
    schema: {
      fields: [
        {
          name: 'connectionName',
          label: 'Connection name',
          type: 'text',
          required: true,
        },
        {
          name: 'newKeyToken',
          label: 'New key or token',
          type: 'password',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Switch',
    schema: {
      fields: [
        {
          name: 'oldKeyStops',
          label: 'Old key stops after how many hours',
          type: 'number',
          required: true,
          min: 0,
          max: 72,
        },
      ],
    },
  },
];
