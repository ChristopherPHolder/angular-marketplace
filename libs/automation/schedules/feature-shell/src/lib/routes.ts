import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SchedulesStore } from '@marketplace/automation/schedules/data-access';
import { WORKFLOW_VIEWS } from '@marketplace/entities/workflow/ui';

/** Things that run at a time. */
export const routes = pagesOf(
  {
    domain: 'automation/schedules',
    access: 'permission',
    store: SchedulesStore,
    views: WORKFLOW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'schedules',
      title: 'Schedules',
      intro: 'What runs when, and what runs next.',
    },
    {
      page: 'ask',
      name: 'schedule-editor',
      title: 'Schedule editor',
      intro: 'Pick the workflow and the times it should run.',
      submit: 'Save the schedule',
      done: 'It is saved. The next run is shown in the list.',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'whichWorkflow',
                label: 'Which workflow?',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'often',
                label: 'How often',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Every hour',
                  'Every day',
                  'Every week',
                  'Every month',
                ]),
              },
              { name: 'time', label: 'At what time', type: 'time' },
              { name: 'firstDay', label: 'First day', type: 'date' },
              { name: 'skipWeekends', label: 'Skip weekends', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
