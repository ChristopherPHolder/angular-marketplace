import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MilestonesStore } from '@marketplace/projects/milestones/data-access';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';

/** The dates a project must hit. */
export const routes = pagesOf(
  {
    domain: 'projects/milestones',
    access: 'permission',
    store: MilestonesStore,
    views: GOAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'milestones',
      title: 'Milestones',
      intro: 'Upcoming milestones, soonest first.',
    },
    {
      page: 'detail',
      name: 'milestone',
      title: 'Milestone',
    },
    {
      page: 'create',
      name: 'plan-a-milestone',
      title: 'Plan a milestone',
      intro: 'Name a date and what will be finished by it.',
      submit: 'Plan it',
      done: 'The milestone is on the plan.',
    },
    {
      page: 'overview',
      name: 'roadmap',
      title: 'Roadmap',
      intro: 'The milestones of all projects on one line.',
      notes: [
        {
          heading: 'Leave air',
          text: 'Two releases in the same week share the same testers. Spread them.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'move-a-milestone',
      title: 'Move a milestone',
      intro: 'Change a date openly, and say why.',
      submit: 'Move the date',
      done: 'The new date is set and the team is told.',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              {
                name: 'milestoneName',
                label: 'Milestone name',
                type: 'text',
                required: true,
              },
              {
                name: 'newDate',
                label: 'New date',
                type: 'date',
                required: true,
              },
              {
                name: 'causedChange',
                label: 'What caused the change?',
                type: 'choice',
                required: true,
                options: toOptions(['Scope', 'People', 'Supplier', 'Priority']),
              },
            ],
          },
        },
      ],
    },
  ],
);
