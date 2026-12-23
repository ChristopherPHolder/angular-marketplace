import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build an item group” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Group',
    schema: {
      fields: [
        {
          name: 'nameGroup',
          label: 'Name of the group',
          type: 'text',
          required: true,
        },
        {
          name: 'kindGroup',
          label: 'Kind of group',
          type: 'choice',
          required: true,
          options: toOptions(['Set', 'Family', 'Spare parts']),
        },
      ],
    },
  },
  {
    name: 'Items',
    schema: {
      fields: [
        {
          name: 'itemNumbers',
          label: 'Item numbers',
          type: 'long-text',
          required: true,
        },
        { name: 'whichOneComes', label: 'Which one comes first', type: 'text' },
      ],
    },
  },
];
