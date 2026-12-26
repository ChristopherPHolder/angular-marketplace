import { pagesOf } from '@marketplace/core/kinds/feature';
import { CommentaryStore } from '@marketplace/reporting/commentary/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** What people say about the figures. */
export const routes = pagesOf(
  {
    domain: 'reporting/commentary',
    access: 'permission',
    store: CommentaryStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'report-notes',
      title: 'Report notes',
      intro: 'Reports with notes on them.',
    },
    {
      page: 'detail',
      name: 'report-note',
      title: 'Report note',
    },
    {
      page: 'ask',
      name: 'annotate-a-report',
      title: 'Annotate a report',
      intro: 'Explain a spike before someone asks.',
      submit: 'Add the note',
      done: 'Your note is attached.',
      steps: [
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'reportName',
                label: 'Report name',
                type: 'text',
                required: true,
              },
              { name: 'dateRefers', label: 'Date it refers to', type: 'date' },
              {
                name: 'note',
                label: 'Your note',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'discussion-activity',
      title: 'Discussion activity',
      intro: 'Where questions come up most.',
    },
    {
      page: 'ask',
      name: 'ask-about-a-figure',
      title: 'Ask about a figure',
      intro: 'Ask next to the number, not in a side channel.',
      submit: 'Ask',
      done: 'The owner of the figure is told of your question.',
      steps: [
        {
          name: 'Question',
          schema: {
            fields: [
              {
                name: 'reportName',
                label: 'Report name',
                type: 'text',
                required: true,
              },
              { name: 'figure', label: 'Figure', type: 'text', required: true },
              {
                name: 'wantKnow',
                label: 'What you want to know',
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
