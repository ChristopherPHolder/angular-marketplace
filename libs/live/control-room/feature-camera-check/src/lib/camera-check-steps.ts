import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Camera check” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Device',
    schema: {
      fields: [
        {
          name: 'camera',
          label: 'Camera',
          type: 'choice',
          required: true,
          options: toOptions(['Built in', 'External', 'Phone']),
        },
        {
          name: 'microphone',
          label: 'Microphone',
          type: 'choice',
          required: true,
          options: toOptions(['Built in', 'Headset', 'External']),
        },
      ],
    },
  },
  {
    name: 'Room',
    schema: {
      fields: [
        {
          name: 'lightFace',
          label: 'Is the light on your face?',
          type: 'yes-no',
        },
        {
          name: 'quiet',
          label: 'Is it quiet?',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
