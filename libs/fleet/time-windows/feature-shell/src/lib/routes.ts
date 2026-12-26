import { pagesOf } from '@marketplace/core/kinds/feature';
import { TimeWindowsStore } from '@marketplace/fleet/time-windows/data-access';

/** When buyers can ask for delivery. */
export const routes = pagesOf(
  {
    domain: 'fleet/time-windows',
    access: 'permission',
    store: TimeWindowsStore,
  },
  [
    {
      page: 'own-list',
      name: 'time-windows',
      title: 'Time windows',
      intro: 'The slots buyers can choose, and how many fit in each.',
      columns: [
        { name: 'day', label: 'Day', type: 'text' },
        { name: 'from', label: 'From', type: 'text' },
        { name: 'until', label: 'Until', type: 'text' },
        { name: 'deliveries', label: 'Deliveries', type: 'number' },
        { name: 'open', label: 'Open', type: 'yes' },
      ],
    },
    {
      page: 'settings',
      name: 'edit-time-windows',
      title: 'Edit time windows',
      intro: 'Orders already placed keep their time.',
      submit: 'Save the times',
      done: 'Saved. New orders use these times.',
      steps: [
        {
          name: 'Slots',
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
            ],
          },
        },
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'deliveriesPerSlot',
                label: 'Deliveries per slot',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
              {
                name: 'offerSameDay',
                label: 'Offer the same day',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
