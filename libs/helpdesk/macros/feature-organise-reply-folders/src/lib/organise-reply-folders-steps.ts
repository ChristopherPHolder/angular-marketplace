import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Organise reply folders” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Organise reply folders',
    schema: {
      fields: [
        {
          name: 'folderNewReplies',
          label: 'Folder for new replies',
          type: 'text',
        },
        {
          name: 'showUnusedReplies',
          label: 'Show unused replies last',
          type: 'yes-no',
        },
        {
          name: 'sortBy',
          label: 'Sort by',
          type: 'choice',
          options: toOptions(['Name', 'Use', 'Date changed']),
        },
      ],
    },
  },
];
