import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Define when to notify” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Trigger',
    schema: {
      fields: [
        {
          name: 'when',
          label: 'When',
          type: 'choice',
          required: true,
          options: toOptions([
            'Order shipped',
            'Price dropped',
            'Payment failed',
            'Review asked',
          ]),
        },
      ],
    },
  },
  {
    name: 'Delivery',
    schema: {
      fields: [
        {
          name: 'channel',
          label: 'Channel',
          type: 'choice',
          required: true,
          options: toOptions(['Inbox', 'E-mail', 'Push', 'Text message']),
        },
        {
          name: 'waitMinutesBefore',
          label: 'Wait minutes before sending',
          type: 'number',
          min: 0,
          max: 10080,
        },
        {
          name: 'respectQuietHours',
          label: 'Respect quiet hours',
          type: 'yes-no',
        },
      ],
    },
  },
];
