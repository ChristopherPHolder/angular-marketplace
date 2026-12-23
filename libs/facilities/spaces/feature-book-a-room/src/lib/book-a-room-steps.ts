import { FormStep } from '@marketplace/core/forms/util';

/** What “Book a room” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a room',
    schema: {
      fields: [
        { name: 'roomName', label: 'Room name', type: 'text', required: true },
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'from', label: 'From', type: 'time', required: true },
        { name: 'until', label: 'Until', type: 'time', required: true },
        { name: 'people', label: 'People', type: 'number', min: 1, max: 500 },
      ],
    },
  },
];
