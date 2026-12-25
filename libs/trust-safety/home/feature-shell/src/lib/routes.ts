import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/trust-safety/home/data-access';
import { ABUSE_REPORT_VIEWS } from '@marketplace/entities/abuse-report/ui';

/** What was reported and still needs a decision. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/home',
    access: 'permission',
    store: HomeStore,
    views: ABUSE_REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'safety-queue',
      title: 'Safety queue',
      intro: 'Open reports, the most urgent first.',
    },
    {
      page: 'detail',
      name: 'safety-case',
      title: 'Safety case',
    },
    {
      page: 'create',
      name: 'open-a-safety-case',
      title: 'Open a safety case',
      intro: 'Record something you noticed yourself.',
      submit: 'Open the case',
      done: 'The case is open and in the queue.',
      about: 'listing',
    },
    {
      page: 'overview',
      name: 'safety-overview',
      title: 'Safety overview',
      intro: 'How long reports wait and what they are about.',
    },
    {
      page: 'ask',
      name: 'bulk-decide-reports',
      title: 'Bulk decide reports',
      intro: 'One decision for many reports of the same thing.',
      submit: 'Apply the decision',
      done: 'The decision is applied and each reporter is told.',
      steps: [
        {
          name: 'Reports',
          schema: {
            fields: [
              {
                name: 'reportNumbers',
                label: 'Report numbers',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'outcome',
                label: 'Outcome',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Take it down',
                  'Dismiss',
                  'Keep watching',
                ]),
              },
              {
                name: 'reasonGivenReporters',
                label: 'Reason given to reporters',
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
