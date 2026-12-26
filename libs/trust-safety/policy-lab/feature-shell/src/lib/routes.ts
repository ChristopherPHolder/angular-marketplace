import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PolicyLabStore } from '@marketplace/trust-safety/policy-lab/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** The community rules and how they change. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/policy-lab',
    access: 'permission',
    store: PolicyLabStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'community-rules',
      title: 'Community rules',
      intro: 'Every rule in force or in discussion.',
    },
    {
      page: 'detail',
      name: 'community-rule',
      title: 'Community rule',
    },
    {
      page: 'ask',
      name: 'draft-a-community-rule',
      title: 'Draft a community rule',
      intro: 'Write the rule, then say what it is meant to stop.',
      submit: 'Save the draft',
      done: 'The draft is saved for colleagues to read.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'wording',
                label: 'Wording',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Intent',
          schema: {
            fields: [
              {
                name: 'problemSolves',
                label: 'Problem it solves',
                type: 'long-text',
                required: true,
              },
              {
                name: 'examplesStillAllowed',
                label: 'Examples of what is still allowed',
                type: 'long-text',
              },
              { name: 'plannedStart', label: 'Planned start', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'rule-enforcement',
      title: 'Rule enforcement',
      intro: 'Which rules are broken most and how they are enforced.',
    },
    {
      page: 'ask',
      name: 'consult-on-a-change',
      title: 'Consult on a change',
      intro: 'Ask sellers and buyers before a rule changes.',
      submit: 'Open the consultation',
      done: 'The consultation is open. Comments arrive until the date you set.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'ruleConcerned',
                label: 'Rule concerned',
                type: 'text',
                required: true,
              },
              {
                name: 'wouldChange',
                label: 'What would change',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Who and until when',
          schema: {
            fields: [
              {
                name: 'ask',
                label: 'Ask',
                type: 'choice',
                required: true,
                options: toOptions(['Sellers', 'Buyers', 'Both']),
              },
              {
                name: 'close',
                label: 'Close on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
