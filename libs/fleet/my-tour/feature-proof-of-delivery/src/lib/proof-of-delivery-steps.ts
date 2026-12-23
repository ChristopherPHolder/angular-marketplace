import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Proof of delivery” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        {
          name: 'nameWhoTook',
          label: 'Name of who took it',
          type: 'text',
          required: true,
        },
        {
          name: 'leftWhere',
          label: 'Left where',
          type: 'choice',
          options: toOptions([
            'In person',
            'With a neighbour',
            'At the door',
            'In a safe place',
          ]),
        },
      ],
    },
  },
  {
    name: 'Proof',
    schema: {
      fields: [
        { name: 'signatureTaken', label: 'Signature taken', type: 'yes-no' },
        { name: 'note', label: 'A note', type: 'long-text' },
      ],
    },
  },
];
