import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Organise folders” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Folder',
    schema: {
      fields: [
        {
          name: 'folderName',
          label: 'Folder name',
          type: 'text',
          required: true,
        },
        {
          name: 'reportsMove',
          label: 'Reports to move',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Access',
    schema: {
      fields: [
        {
          name: 'whoMayOpen',
          label: 'Who may open it',
          type: 'choice',
          options: toOptions(['Only me', 'My team', 'Everyone']),
        },
      ],
    },
  },
];
