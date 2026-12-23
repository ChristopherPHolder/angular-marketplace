import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record a local rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rule',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'topic',
          label: 'Topic',
          type: 'choice',
          required: true,
          options: toOptions([
            'Consumer rights',
            'Labelling',
            'Packaging',
            'Data',
            'Opening hours',
          ]),
        },
      ],
    },
  },
  {
    name: 'Detail',
    schema: {
      fields: [
        {
          name: 'requires',
          label: 'What it requires',
          type: 'long-text',
          required: true,
        },
        { name: 'source', label: 'Source', type: 'link' },
      ],
    },
  },
];
