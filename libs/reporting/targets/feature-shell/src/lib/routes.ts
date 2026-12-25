import { pagesOf } from '@marketplace/core/kinds/feature';
import { TargetsStore } from '@marketplace/reporting/targets/data-access';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';

/** Numbers the teams aim for. */
export const routes = pagesOf(
  {
    domain: 'reporting/targets',
    access: 'permission',
    store: TargetsStore,
    views: GOAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'targets',
      title: 'Targets',
      intro: 'Every target and how close it is.',
    },
    {
      page: 'detail',
      name: 'target',
      title: 'Target',
    },
    {
      page: 'create',
      name: 'set-a-target',
      title: 'Set a target',
      intro: 'Pick a figure, a number and a date.',
      submit: 'Set it',
      done: 'The target is set.',
    },
    {
      page: 'overview',
      name: 'target-progress',
      title: 'Target progress',
      intro: 'On track, close and behind.',
    },
    {
      page: 'ask',
      name: 'revise-a-target',
      title: 'Revise a target',
      intro: 'Change it openly, not quietly.',
      submit: 'Revise',
      done: 'The new value is recorded next to the old one.',
      steps: [
        {
          name: 'Target',
          schema: {
            fields: [
              {
                name: 'targetName',
                label: 'Target name',
                type: 'text',
                required: true,
              },
              {
                name: 'newValue',
                label: 'New value',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000000,
              },
              { name: 'newEndDate', label: 'New end date', type: 'date' },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'changed',
                label: 'What changed',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
