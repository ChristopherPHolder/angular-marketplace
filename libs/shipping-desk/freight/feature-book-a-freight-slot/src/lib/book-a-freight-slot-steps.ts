import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Book a freight slot” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a freight slot',
    schema: {
      fields: [
        {
          name: 'bookingNumber',
          label: 'Booking number',
          type: 'text',
          required: true,
        },
        { name: 'day', label: 'Day', type: 'date', required: true },
        {
          name: 'window',
          label: 'Window',
          type: 'choice',
          required: true,
          options: toOptions(['Early morning', 'Morning', 'Afternoon']),
        },
        { name: 'dock', label: 'Dock', type: 'text' },
      ],
    },
  },
];
