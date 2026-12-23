import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Receive a return” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Parcel',
    schema: {
      fields: [
        {
          name: 'trackingNumber',
          label: 'Tracking number',
          type: 'text',
          required: true,
        },
        {
          name: 'conditionBox',
          label: 'Condition of the box',
          type: 'choice',
          required: true,
          options: toOptions(['Intact', 'Damaged', 'Opened']),
        },
      ],
    },
  },
  {
    name: 'Contents',
    schema: {
      fields: [
        {
          name: 'piecesCounted',
          label: 'Pieces counted',
          type: 'number',
          required: true,
          min: 0,
          max: 1000,
        },
        {
          name: 'putWhere',
          label: 'Put it where',
          type: 'choice',
          options: toOptions([
            'Inspection shelf',
            'Quarantine',
            'Straight back to stock',
          ]),
        },
      ],
    },
  },
];
