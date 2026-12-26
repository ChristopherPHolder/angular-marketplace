import { toOptions } from '@marketplace/core/forms/util';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AssessorsStore } from '@marketplace/insurance/assessors/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** Experts who inspect the damage. */
export const routes = pagesOf(
  {
    domain: 'insurance/assessors',
    access: 'permission',
    store: AssessorsStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'loss-assessors',
      title: 'Loss assessors',
      intro: 'Who can look, and where.',
    },
    {
      page: 'detail',
      name: 'loss-assessor',
      title: 'Loss assessor',
    },
    {
      page: 'ask',
      name: 'assign-an-assessor',
      title: 'Assign an assessor',
      intro: 'Send the right eyes to the damage.',
      submit: 'Assign',
      done: 'The assessor has the job.',
      steps: [
        {
          name: 'Job',
          schema: {
            fields: [
              {
                name: 'claimNumber',
                label: 'Claim number',
                type: 'text',
                required: true,
              },
              {
                name: 'assessor',
                label: 'Assessor',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Visit',
          schema: {
            fields: [
              { name: 'wantedDay', label: 'Wanted day', type: 'date' },
              {
                name: 'how',
                label: 'How',
                type: 'choice',
                required: true,
                options: toOptions(['On site', 'By video', 'From pictures']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'assessor-turnaround',
      title: 'Assessor turnaround',
      intro: 'Days from job to report.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
    {
      page: 'ask',
      name: 'submit-an-assessment',
      title: 'Submit an assessment',
      intro: 'What you saw and what it is worth.',
      submit: 'Submit',
      done: 'The report is on the claim.',
      steps: [
        {
          name: 'Report',
          schema: {
            fields: [
              {
                name: 'claimNumber',
                label: 'Claim number',
                type: 'text',
                required: true,
              },
              {
                name: 'estimatedDamage',
                label: 'Estimated damage',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
            ],
          },
        },
        {
          name: 'Findings',
          schema: {
            fields: [
              {
                name: 'found',
                label: 'What you found',
                type: 'long-text',
                required: true,
              },
              {
                name: 'signsPriorDamage',
                label: 'Signs of prior damage',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
