import { FormStep } from '@marketplace/core/forms/util';

/** What “Reassign orders in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Move',
    schema: {
      fields: [
        {
          name: 'fromLocation',
          label: 'From location',
          type: 'text',
          required: true,
        },
        {
          name: 'location',
          label: 'To location',
          type: 'text',
          required: true,
        },
        { name: 'ordersDueBefore', label: 'Orders due before', type: 'date' },
      ],
    },
  },
  {
    name: 'Care',
    schema: {
      fields: [
        {
          name: 'onlyOrdersNot',
          label: 'Only orders not yet picked',
          type: 'yes-no',
        },
      ],
    },
  },
];
