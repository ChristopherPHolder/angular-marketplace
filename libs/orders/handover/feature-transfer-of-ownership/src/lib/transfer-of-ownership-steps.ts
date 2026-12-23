import { FormStep } from '@marketplace/core/forms/util';

/** What “Transfer of ownership” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'New owner',
    schema: {
      fields: [
        {
          name: 'fullName',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'dateBirth',
          label: 'Date of birth',
          type: 'date',
          required: true,
        },
        { name: 'address', label: 'Address', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Handover',
    schema: {
      fields: [
        {
          name: 'dayHandover',
          label: 'Day of the handover',
          type: 'date',
          required: true,
        },
        {
          name: 'registrationNumber',
          label: 'Registration number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
