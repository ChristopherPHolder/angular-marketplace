import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PreventiveStore } from '@marketplace/facilities/preventive/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** Service before things break. */
export const routes = pagesOf(
  {
    domain: 'facilities/preventive',
    access: 'permission',
    store: PreventiveStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'maintenance-schedules',
      title: 'Maintenance schedules',
      intro: 'What is serviced how often.',
    },
    {
      page: 'detail',
      name: 'maintenance-schedule',
      title: 'Maintenance schedule',
    },
    {
      page: 'create',
      name: 'create-a-maintenance-schedule',
      title: 'Create a maintenance schedule',
      intro: 'Set what is checked and how often.',
      submit: 'Create it',
      done: 'The schedule is running.',
    },
    {
      page: 'overview',
      name: 'schedule-compliance',
      title: 'Schedule compliance',
      intro: 'How many services happened on time.',
      notes: [
        {
          heading: 'Small neglect',
          text: 'A skipped filter change shows up later as a broken compressor.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'skip-a-service',
      title: 'Skip a service',
      intro: 'Leave one visit out, and say why.',
      submit: 'Skip it',
      done: 'The service is skipped, with your reason.',
      steps: [
        {
          name: 'Skip',
          schema: {
            fields: [
              {
                name: 'scheduleName',
                label: 'Schedule name',
                type: 'text',
                required: true,
              },
              {
                name: 'plannedDay',
                label: 'Planned day',
                type: 'date',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Not in use',
                  'Replaced soon',
                  'Contractor unavailable',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
