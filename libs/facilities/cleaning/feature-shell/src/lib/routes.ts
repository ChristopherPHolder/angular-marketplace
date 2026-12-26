import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CleaningStore } from '@marketplace/facilities/cleaning/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Keeping rooms clean, round by round. */
export const routes = pagesOf(
  {
    domain: 'facilities/cleaning',
    access: 'permission',
    store: CleaningStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cleaning-rounds',
      title: 'Cleaning rounds',
      intro: 'Rounds for today and this week.',
    },
    {
      page: 'detail',
      name: 'cleaning-round',
      title: 'Cleaning round',
    },
    {
      page: 'create',
      name: 'plan-a-cleaning-round',
      title: 'Plan a cleaning round',
      intro: 'List the rooms and when they are done.',
      submit: 'Plan it',
      done: 'The round is planned.',
    },
    {
      page: 'overview',
      name: 'round-completion',
      title: 'Round completion',
      intro: 'How many rounds were finished.',
      notes: [
        {
          heading: 'After events',
          text: 'Add a round when rooms were full. The usual one is not enough.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'report-a-spill',
      title: 'Report a spill',
      intro: 'Something on the floor that somebody could slip on.',
      submit: 'Call for help',
      done: 'Somebody is on the way.',
      steps: [
        {
          name: 'Spill',
          schema: {
            fields: [
              {
                name: 'where',
                label: 'Where is it?',
                type: 'text',
                required: true,
              },
              {
                name: 'whatIsIt',
                label: 'What is it?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Water',
                  'Oil',
                  'Chemical',
                  'Food',
                  'Other',
                ]),
              },
              {
                name: 'areaClosedOff',
                label: 'Is the area closed off',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
