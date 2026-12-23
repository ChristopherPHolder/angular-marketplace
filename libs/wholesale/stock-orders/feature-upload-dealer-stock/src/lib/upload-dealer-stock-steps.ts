import { FormStep } from '@marketplace/core/forms/util';

/** What “Upload dealer stock” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Your file',
    schema: {
      fields: [
        {
          name: 'linkStockFile',
          label: 'Link to the stock file',
          type: 'link',
          required: true,
        },
        { name: 'counted', label: 'Counted on', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [
        {
          name: 'anythingUnusualAbout',
          label: 'Anything unusual about these numbers',
          type: 'long-text',
        },
      ],
    },
  },
];
