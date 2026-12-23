import { FormStep } from '@marketplace/core/forms/util';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_TONE_OPTIONS,
} from '@marketplace/entities/notification/model';

/** What “Create a broadcast” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a broadcast',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'long-text', required: true },
        {
          name: 'tone',
          label: 'Tone',
          type: 'choice',
          required: true,
          options: [...NOTIFICATION_TONE_OPTIONS],
        },
        {
          name: 'channel',
          label: 'Sent by',
          type: 'choice',
          required: true,
          options: [...NOTIFICATION_CHANNEL_OPTIONS],
        },
      ],
    },
  },
];
