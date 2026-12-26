import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/facilities/home/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Repairs and jobs around the buildings. */
export const routes = pagesOf(
  {
    domain: 'facilities/home',
    access: 'permission',
    store: HomeStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'work-orders',
      title: 'Work orders',
      intro: 'Jobs that are open, urgent ones first.',
    },
    {
      page: 'detail',
      name: 'work-order',
      title: 'Work order',
    },
    {
      page: 'create',
      name: 'raise-a-work-order',
      title: 'Raise a work order',
      intro: 'Something broke. Say what and where.',
      submit: 'Raise it',
      done: 'The work order is raised.',
    },
    {
      page: 'overview',
      name: 'facilities-today',
      title: 'Facilities today',
      intro: 'What the crew has on its plate today.',
      notes: [
        {
          heading: 'Safety jumps the queue',
          text: 'Anything that can hurt somebody goes to the top, whatever its age.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assign-work-orders',
      title: 'Assign work orders',
      intro: 'Hand several jobs to somebody at once.',
      submit: 'Assign them',
      done: 'The crew is told.',
      steps: [
        {
          name: 'Assignment',
          schema: {
            fields: [
              {
                name: 'workOrderNumbers',
                label: 'Work order numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'technician',
                label: 'Technician',
                type: 'text',
                required: true,
              },
              { name: 'doneBy', label: 'Done by', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
