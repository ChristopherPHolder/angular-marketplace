import { FormStep } from '@marketplace/core/forms/util';
import { VENUE_EVENT_KIND_OPTIONS } from '@marketplace/entities/venue-event/model';

/** What “Program editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Program editor',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'subtitle', label: 'Subtitle', type: 'text' },
        { name: 'description', label: 'What happens', type: 'long-text' },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...VENUE_EVENT_KIND_OPTIONS],
        },
        { name: 'fromAge', label: 'From age', type: 'number', min: 0 },
        {
          name: 'ticketsEach',
          label: 'Tickets per person',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'resaleLimit',
          label: 'Resale up to',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'doorsAt', label: 'Doors open', type: 'date' },
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'endsAt', label: 'Ends', type: 'date', required: true },
      ],
    },
  },
];
