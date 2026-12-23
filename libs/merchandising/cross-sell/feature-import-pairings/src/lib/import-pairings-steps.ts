import { FormStep } from '@marketplace/core/forms/util';

/** What “Import pairings” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Import pairings',
    schema: {
      fields: [
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'replaceExistingPairings',
          label: 'Replace existing pairings',
          type: 'yes-no',
        },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
