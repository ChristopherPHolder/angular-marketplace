import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/planning/home/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** The rounds in which demand, stock and money are agreed. */
export const routes = pagesOf(
  {
    domain: 'planning/home',
    access: 'permission',
    store: HomeStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'planning-cycles',
      title: 'Planning cycles',
      intro: 'Past and running cycles.',
    },
    {
      page: 'detail',
      name: 'planning-cycle',
      title: 'Planning cycle',
    },
    {
      page: 'create',
      name: 'open-a-planning-cycle',
      title: 'Open a planning cycle',
      intro: 'Set the period and the dates for every step.',
      submit: 'Open the cycle',
      done: 'The cycle is open.',
    },
    {
      page: 'overview',
      name: 'planning-overview',
      title: 'Planning overview',
      intro: 'Where this cycle stands.',
      notes: [
        {
          heading: 'Lock on time',
          text: 'A plan changed every week is no plan. Agree a cut-off and keep it.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'lock-a-cycle',
      title: 'Lock a cycle',
      intro: 'Freeze the figures so buying can start.',
      submit: 'Lock it',
      done: 'The cycle is locked.',
      steps: [
        {
          name: 'Lock',
          schema: {
            fields: [
              {
                name: 'cycleName',
                label: 'Cycle name',
                type: 'text',
                required: true,
              },
              {
                name: 'noteTeams',
                label: 'Note to the teams',
                type: 'long-text',
              },
              {
                name: 'iHaveChecked',
                label: 'I have checked the open points',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
