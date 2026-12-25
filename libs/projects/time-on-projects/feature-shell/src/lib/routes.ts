import { pagesOf } from '@marketplace/core/kinds/feature';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import { TIME_ENTRY_VIEWS } from '@marketplace/entities/time-entry/ui';

/** Hours spent, checked and added up. */
export const routes = pagesOf(
  {
    domain: 'projects/time-on-projects',
    access: 'permission',
    store: TimeOnProjectsStore,
    views: TIME_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'project-hours',
      title: 'Project hours',
      intro: 'Entries by person and project.',
    },
    {
      page: 'detail',
      name: 'hour-record',
      title: 'Hour record',
    },
    {
      page: 'create',
      name: 'log-project-hours',
      title: 'Log project hours',
      intro: 'Note your time while you still remember it.',
      submit: 'Log the hours',
      done: 'The hours are recorded.',
    },
    {
      page: 'overview',
      name: 'hours-by-project',
      title: 'Hours by project',
      intro: 'Where the time went this month.',
      notes: [
        {
          heading: 'Small chunks',
          text: 'Hours entered daily are closer to the truth than those written on Friday.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'approve-project-hours',
      title: 'Approve project hours',
      intro: 'Check a week of entries before it is billed.',
      submit: 'Approve',
      done: 'The hours are approved.',
      steps: [
        {
          name: 'Approval',
          schema: {
            fields: [
              {
                name: 'personWhoseWeek',
                label: 'Person whose week it is',
                type: 'text',
                required: true,
              },
              {
                name: 'weekStarting',
                label: 'Week starting',
                type: 'date',
                required: true,
              },
              { name: 'remarks', label: 'Remarks', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
