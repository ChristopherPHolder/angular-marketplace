import { FormStep } from '@marketplace/core/forms/util';

/** What “Run a double points day” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Run a double points day',
    schema: {
      fields: [
        { name: 'whichDay', label: 'Which day', type: 'date', required: true },
        { name: 'category', label: 'Category', type: 'text' },
        {
          name: 'announceBeforehand',
          label: 'Announce it beforehand',
          type: 'yes-no',
        },
      ],
    },
  },
];
