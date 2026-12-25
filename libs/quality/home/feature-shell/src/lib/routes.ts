import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/quality/home/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Problems found in goods and how they are handled. */
export const routes = pagesOf(
  {
    domain: 'quality/home',
    access: 'permission',
    store: HomeStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'quality-findings',
      title: 'Quality findings',
      intro: 'Findings that need somebody.',
    },
    {
      page: 'detail',
      name: 'quality-finding',
      title: 'Quality finding',
    },
    {
      page: 'create',
      name: 'record-a-finding',
      title: 'Record a finding',
      intro: 'Write down a flaw the moment you see it.',
      submit: 'Record it',
      done: 'The finding is recorded.',
    },
    {
      page: 'overview',
      name: 'quality-overview',
      title: 'Quality overview',
      intro: 'Open findings and how old they are.',
      notes: [
        {
          heading: 'Old ones smell',
          text: 'A finding open for a month has usually found no owner.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assign-findings',
      title: 'Assign findings',
      intro: 'Give each finding to a person.',
      submit: 'Assign',
      done: 'The owners are told.',
      steps: [
        {
          name: 'Hand-over',
          schema: {
            fields: [
              {
                name: 'findingNumbers',
                label: 'Finding numbers',
                type: 'long-text',
                required: true,
              },
              { name: 'owner', label: 'Owner', type: 'text', required: true },
              {
                name: 'answerExpectedBy',
                label: 'Answer expected by',
                type: 'date',
              },
            ],
          },
        },
      ],
    },
  ],
);
