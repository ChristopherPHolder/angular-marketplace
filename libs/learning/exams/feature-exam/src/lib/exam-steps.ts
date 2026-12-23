import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Exam” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Honesty',
    schema: {
      fields: [
        {
          name: 'iAnswerOwn',
          label: 'I answer on my own',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Part one',
    schema: {
      fields: [
        {
          name: 'longMayBuyer',
          label: 'How long may a buyer return something?',
          type: 'choice',
          required: true,
          options: toOptions(['Seven days', 'Fourteen days', 'Thirty days']),
        },
        {
          name: 'whoPaysParcel',
          label: 'Who pays the parcel back?',
          type: 'choice',
          required: true,
          options: toOptions(['The seller', 'The buyer', 'It depends']),
        },
      ],
    },
  },
  {
    name: 'Part two',
    schema: {
      fields: [
        {
          name: 'whenParcelLost',
          label: 'What do you do when a parcel is lost?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
