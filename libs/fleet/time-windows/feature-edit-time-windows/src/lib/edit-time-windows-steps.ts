import { FormStep } from '@marketplace/core/forms/util';

/** What “Edit time windows” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Edit time windows',
    schema: {
      fields: [
        {
          name: 'firstSlotStarts',
          label: 'First slot starts',
          type: 'time',
          required: true,
        },
        {
          name: 'lastSlotEnds',
          label: 'Last slot ends',
          type: 'time',
          required: true,
        },
        {
          name: 'hoursPerSlot',
          label: 'Hours per slot',
          type: 'number',
          required: true,
          min: 1,
          max: 8,
        },
        {
          name: 'deliveriesPerSlot',
          label: 'Deliveries per slot',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
        { name: 'offerSameDay', label: 'Offer the same day', type: 'yes-no' },
      ],
    },
  },
];
