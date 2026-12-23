import { FormStep } from '@marketplace/core/forms/util';
import { API_KEY_MODE_OPTIONS } from '@marketplace/entities/api-key/model';

/** What “Create a service account” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a service account',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'mode',
          label: 'For',
          type: 'choice',
          required: true,
          options: [...API_KEY_MODE_OPTIONS],
        },
        { name: 'scopes', label: 'What it may do', type: 'text' },
        { name: 'addresses', label: 'Only from', type: 'text' },
        {
          name: 'requestsPerMinute',
          label: 'Most requests in a minute',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'expiresAt', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
