import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BoardsStore } from '@marketplace/projects/boards/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Tasks in columns, so everybody sees what is next. */
export const routes = pagesOf(
  {
    domain: 'projects/boards',
    access: 'permission',
    store: BoardsStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'work-boards',
      title: 'Work boards',
      intro: 'Every board and its open tasks.',
    },
    {
      page: 'detail',
      name: 'work-board',
      title: 'Work board',
    },
    {
      page: 'ask',
      name: 'create-a-board',
      title: 'Create a board',
      intro: 'A place for one team to line up its work.',
      submit: 'Create the board',
      done: 'The board is ready.',
      steps: [
        {
          name: 'Board',
          schema: {
            fields: [
              {
                name: 'boardName',
                label: 'Board name',
                type: 'text',
                required: true,
              },
              { name: 'team', label: 'Team', type: 'text', required: true },
              {
                name: 'columns',
                label: 'Columns',
                type: 'choice',
                options: toOptions(['Simple three', 'With review', 'Custom']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'flow-overview',
      title: 'Flow overview',
      intro: 'How tasks move, and where they stick.',
      notes: [
        {
          heading: 'Waiting is work too',
          text: 'A full waiting column means somebody owes an answer. Chase it.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-work-limits',
      title: 'Set work limits',
      intro: 'Cap how much is started, so more gets finished.',
      submit: 'Save the limits',
      done: 'The limits are saved.',
      steps: [
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'tasksProgressPer',
                label: 'Tasks in progress per person',
                type: 'number',
                min: 1,
                max: 20,
              },
              {
                name: 'tasksReview',
                label: 'Tasks in review',
                type: 'number',
                min: 1,
                max: 50,
              },
              {
                name: 'warnWhenExceeded',
                label: 'Warn when exceeded',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
