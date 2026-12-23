import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Print price tags” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'whichTags',
          label: 'Which tags?',
          type: 'choice',
          required: true,
          options: toOptions(['Changed only', 'One item', 'Whole shelf']),
        },
        { name: 'itemShelf', label: 'Item or shelf', type: 'text' },
      ],
    },
  },
  {
    name: 'Paper',
    schema: {
      fields: [
        {
          name: 'size',
          label: 'Size',
          type: 'choice',
          required: true,
          options: toOptions(['Small', 'Shelf strip', 'Poster']),
        },
        { name: 'copies', label: 'Copies', type: 'number', min: 1, max: 20 },
      ],
    },
  },
];
