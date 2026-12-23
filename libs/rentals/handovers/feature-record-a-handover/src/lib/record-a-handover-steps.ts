import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record a handover” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Handover',
    schema: {
      fields: [
        {
          name: 'rentalNumber',
          label: 'Rental number',
          type: 'text',
          required: true,
        },
        {
          name: 'meterReading',
          label: 'Meter reading',
          type: 'number',
          min: 0,
          max: 1000000,
        },
        {
          name: 'fuelCharge',
          label: 'Fuel or charge',
          type: 'choice',
          options: toOptions(['Full', 'Three quarters', 'Half', 'Low']),
        },
      ],
    },
  },
  {
    name: 'Condition',
    schema: {
      fields: [
        { name: 'visibleDamage', label: 'Visible damage', type: 'long-text' },
        {
          name: 'renterHasChecked',
          label: 'Renter has checked it with you',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
