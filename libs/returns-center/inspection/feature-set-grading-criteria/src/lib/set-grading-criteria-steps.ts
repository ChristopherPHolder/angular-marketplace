import { FormStep } from '@marketplace/core/forms/util';

/** What “Set grading criteria” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set grading criteria',
    schema: {
      fields: [
        {
          name: 'likeNewMeans',
          label: 'Like new means',
          type: 'long-text',
          required: true,
        },
        {
          name: 'goodMeans',
          label: 'Good means',
          type: 'long-text',
          required: true,
        },
        {
          name: 'usedMeans',
          label: 'Used means',
          type: 'long-text',
          required: true,
        },
        {
          name: 'photoNeededBelow',
          label: 'Photo needed below grade good',
          type: 'yes-no',
        },
      ],
    },
  },
];
