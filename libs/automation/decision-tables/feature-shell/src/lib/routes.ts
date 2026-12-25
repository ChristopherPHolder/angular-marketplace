import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DecisionTablesStore } from '@marketplace/automation/decision-tables/data-access';

/** Rules as rows, that anybody can read. */
export const routes = pagesOf(
  {
    domain: 'automation/decision-tables',
    access: 'permission',
    store: DecisionTablesStore,
  },
  [
    {
      page: 'own-list',
      name: 'decision-tables',
      title: 'Decision tables',
      intro: 'Tables that answer one question the same way every time.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'decides', label: 'Decides', type: 'text' },
        { name: 'rows', label: 'Rows', type: 'number' },
        { name: 'active', label: 'Active', type: 'yes' },
      ],
    },
    {
      page: 'ask',
      name: 'decision-table-editor',
      title: 'Decision table editor',
      intro: 'One question, the cases, and what follows from each.',
      submit: 'Save the table',
      done: 'The table is saved. Try it with a case before you turn it on.',
      steps: [
        {
          name: 'Question',
          schema: {
            fields: [
              {
                name: 'decide',
                label: 'What does it decide?',
                type: 'text',
                required: true,
              },
              {
                name: 'ifNoRow',
                label: 'If no row fits',
                type: 'choice',
                required: true,
                options: toOptions(['Ask a person', 'Say no', 'Say yes']),
              },
            ],
          },
        },
        {
          name: 'Rows',
          schema: {
            fields: [
              {
                name: 'rowsOneEach',
                label: 'Rows, one for each line: case then answer',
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
