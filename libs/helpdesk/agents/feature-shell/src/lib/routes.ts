import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AgentsStore } from '@marketplace/helpdesk/agents/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** The people who answer. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/agents',
    access: 'permission',
    store: AgentsStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'support-agents',
      title: 'Support agents',
      intro: 'Everybody who works tickets, and whether they are on.',
    },
    {
      page: 'detail',
      name: 'support-agent',
      title: 'Support agent',
    },
    {
      page: 'ask',
      name: 'invite-an-agent',
      title: 'Invite an agent',
      intro: 'Bring a new colleague to the desk.',
      submit: 'Send the invitation',
      done: 'The invitation is sent.',
      about: 'user',
      steps: [
        {
          name: 'Agent',
          schema: {
            fields: [
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'workAddress',
                label: 'Work address',
                type: 'email',
                required: true,
              },
              {
                name: 'firstQueue',
                label: 'First queue',
                type: 'choice',
                options: toOptions([
                  'Orders',
                  'Payments',
                  'Accounts',
                  'General',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'agent-workload',
      title: 'Agent workload',
      intro: 'Who carries how much right now.',
      notes: [
        {
          heading: 'Not a race',
          text: 'Count the hard tickets too. Ten quick answers can weigh less than one complaint.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-agent-skills',
      title: 'Set agent skills',
      intro: 'Say what each person can handle, so routing finds them.',
      submit: 'Save the skills',
      done: 'The skills are saved.',
      steps: [
        {
          name: 'Skills',
          schema: {
            fields: [
              { name: 'agentName', label: 'Agent name', type: 'text' },
              {
                name: 'languagesSpoken',
                label: 'Languages spoken',
                type: 'text',
              },
              {
                name: 'handlesRefunds',
                label: 'Handles refunds',
                type: 'yes-no',
              },
              {
                name: 'level',
                label: 'Level',
                type: 'choice',
                options: toOptions(['Learning', 'Confident', 'Expert']),
              },
            ],
          },
        },
      ],
    },
  ],
);
