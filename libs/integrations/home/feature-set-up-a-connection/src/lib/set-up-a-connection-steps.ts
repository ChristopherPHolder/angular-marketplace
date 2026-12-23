import { FormStep } from '@marketplace/core/forms/util';
import { SOURCE_CONNECTION_SCHEDULE_OPTIONS } from '@marketplace/entities/source-connection/model';

/** What “Set up a connection” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'source', label: 'Source', type: 'text', required: true },
        { name: 'address', label: 'Address', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        { name: 'provides', label: 'Answers for', type: 'text' },
        {
          name: 'schedule',
          label: 'Asked',
          type: 'choice',
          required: true,
          options: [...SOURCE_CONNECTION_SCHEDULE_OPTIONS],
        },
      ],
    },
  },
];
