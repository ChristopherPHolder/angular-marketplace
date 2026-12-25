import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ChangeRequestsStore } from '@marketplace/projects/change-requests/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Asking to change what was agreed. */
export const routes = pagesOf(
  {
    domain: 'projects/change-requests',
    access: 'permission',
    store: ChangeRequestsStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'project-changes',
      title: 'Project changes',
      intro: 'Requests and their decisions.',
    },
    {
      page: 'detail',
      name: 'project-change',
      title: 'Project change',
    },
    {
      page: 'ask',
      name: 'request-a-change',
      title: 'Request a change',
      intro: 'Propose a change to scope, date or budget.',
      submit: 'Send the request',
      done: 'Your request goes to the project lead.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'affectedProject',
                label: 'Affected project',
                type: 'text',
                required: true,
              },
              {
                name: 'shouldChange',
                label: 'What should change?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'whyNow',
                label: 'Why now?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Effect',
          schema: {
            fields: [
              {
                name: 'extraDays',
                label: 'Extra days',
                type: 'number',
                min: 0,
                max: 365,
              },
              {
                name: 'extraCost',
                label: 'Extra cost',
                type: 'number',
                min: 0,
                max: 10000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'change-impact',
      title: 'Change impact',
      intro: 'What approved changes have added up to.',
      notes: [
        {
          heading: 'Small ones count',
          text: 'Ten tiny changes move a date as surely as one large one.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'decide-on-a-change',
      title: 'Decide on a change',
      intro: 'Accept, decline or send back.',
      submit: 'Record the decision',
      done: 'The decision is recorded.',
      steps: [
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'requestTitle',
                label: 'Request title',
                type: 'text',
                required: true,
              },
              {
                name: 'outcome',
                label: 'Outcome',
                type: 'choice',
                required: true,
                options: toOptions(['Accept', 'Decline', 'Needs more detail']),
              },
              { name: 'reasoning', label: 'Reasoning', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
