import { pagesOf } from '@marketplace/core/kinds/feature';
import { DispatchStore } from '@marketplace/field-service/dispatch/data-access';
import { ROUTE_VIEWS } from '@marketplace/entities/route/ui';

/** Who goes where, in which order. */
export const routes = pagesOf(
  {
    domain: 'field-service/dispatch',
    access: 'signed-in',
    store: DispatchStore,
    views: ROUTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'dispatch-board',
      title: 'Dispatch board',
      intro: 'Routes of the day.',
    },
    {
      page: 'detail',
      name: 'dispatch-slot',
      title: 'Dispatch slot',
    },
    {
      page: 'ask',
      name: 'assign-a-visit',
      title: 'Assign a visit',
      intro: 'Put a visit onto somebody’s route.',
      submit: 'Assign it',
      done: 'The technician has the visit.',
      steps: [
        {
          name: 'Visit',
          schema: {
            fields: [
              {
                name: 'visitReference',
                label: 'Visit reference',
                type: 'text',
                required: true,
              },
              {
                name: 'technicianChosen',
                label: 'Technician chosen',
                type: 'text',
                required: true,
              },
              { name: 'arrivalTime', label: 'Arrival time', type: 'time' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'dispatch-load',
      title: 'Dispatch load',
      intro: 'How full each technician’s day is.',
      notes: [
        {
          heading: 'Travel counts',
          text: 'Group by district before you fill the hours.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'swap-technicians',
      title: 'Swap technicians',
      intro: 'Exchange two people’s work for a day.',
      submit: 'Swap',
      done: 'The routes are exchanged.',
      steps: [
        {
          name: 'Swap',
          schema: {
            fields: [
              {
                name: 'firstTechnician',
                label: 'First technician',
                type: 'text',
                required: true,
              },
              {
                name: 'secondTechnician',
                label: 'Second technician',
                type: 'text',
                required: true,
              },
              {
                name: 'dayAffected',
                label: 'Day affected',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
