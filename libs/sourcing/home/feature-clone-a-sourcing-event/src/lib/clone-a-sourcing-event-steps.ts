import { FormStep } from '@marketplace/core/forms/util';

/** What “Clone a sourcing event” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Clone a sourcing event',
    schema: {
      fields: [
        {
          name: 'eventCopy',
          label: 'Event to copy',
          type: 'text',
          required: true,
        },
        { name: 'newTitle', label: 'New title', type: 'text', required: true },
        {
          name: 'keepSameSuppliers',
          label: 'Keep the same suppliers',
          type: 'yes-no',
        },
        {
          name: 'newClosingDate',
          label: 'New closing date',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
