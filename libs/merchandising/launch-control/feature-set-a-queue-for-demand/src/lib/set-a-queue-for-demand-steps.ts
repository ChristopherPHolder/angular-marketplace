import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a queue for demand” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a queue for demand',
    schema: {
      fields: [
        {
          name: 'shoppersLetEach',
          label: 'Shoppers let in each minute',
          type: 'number',
          required: true,
          min: 10,
          max: 100000,
        },
        {
          name: 'waitingRoomMessage',
          label: 'Waiting room message',
          type: 'long-text',
        },
        {
          name: 'randomOrderEarly',
          label: 'Random order for early arrivals',
          type: 'yes-no',
        },
        {
          name: 'holdPlaceMany',
          label: 'Hold a place for how many minutes',
          type: 'number',
          min: 1,
          max: 60,
        },
      ],
    },
  },
];
