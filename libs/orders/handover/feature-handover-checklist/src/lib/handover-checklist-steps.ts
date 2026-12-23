import { FormStep } from '@marketplace/core/forms/util';

/** What “Handover checklist” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Look at it',
    schema: {
      fields: [
        {
          name: 'listingSaid',
          label: 'It is what the listing said',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'worksAsShould',
          label: 'It works as it should',
          type: 'yes-no',
          required: true,
        },
        { name: 'marksDamage', label: 'Marks or damage', type: 'long-text' },
      ],
    },
  },
  {
    name: 'Papers',
    schema: {
      fields: [
        {
          name: 'allPapersAre',
          label: 'All papers are here',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'numberKeys',
          label: 'Number of keys',
          type: 'number',
          min: 0,
          max: 10,
        },
        {
          name: 'meterReading',
          label: 'Meter reading',
          type: 'number',
          min: 0,
          max: 10000000,
        },
      ],
    },
  },
];
