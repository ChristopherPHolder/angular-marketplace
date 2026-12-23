import { FormStep } from '@marketplace/core/forms/util';
import { MARKETING_CAMPAIGN_CHANNEL_OPTIONS } from '@marketplace/entities/marketing-campaign/model';

/** What “Landing page editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Landing page editor',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'subject', label: 'Subject', type: 'text', required: true },
        {
          name: 'message',
          label: 'Message',
          type: 'long-text',
          required: true,
        },
        { name: 'audience', label: 'For whom', type: 'text', required: true },
        {
          name: 'channel',
          label: 'Sent by',
          type: 'choice',
          required: true,
          options: [...MARKETING_CAMPAIGN_CHANNEL_OPTIONS],
        },
        {
          name: 'budget',
          label: 'Budget',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'endsAt', label: 'Ends', type: 'date' },
      ],
    },
  },
];
