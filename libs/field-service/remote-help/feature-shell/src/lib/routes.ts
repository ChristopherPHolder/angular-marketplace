import { pagesOf } from '@marketplace/core/kinds/feature';
import { RemoteHelpStore } from '@marketplace/field-service/remote-help/data-access';
import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';

/** Fixing things without driving there. */
export const routes = pagesOf(
  {
    domain: 'field-service/remote-help',
    access: 'signed-in',
    store: RemoteHelpStore,
    views: CONVERSATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'remote-sessions',
      title: 'Remote sessions',
      intro: 'Sessions held and planned.',
    },
    {
      page: 'detail',
      name: 'remote-session',
      title: 'Remote session',
    },
    {
      page: 'ask',
      name: 'start-a-remote-session',
      title: 'Start a remote session',
      intro: 'Look through their camera and talk them through it.',
      submit: 'Start it',
      done: 'The customer gets a link.',
      steps: [
        {
          name: 'Session',
          schema: {
            fields: [
              {
                name: 'customerHelp',
                label: 'Customer to help',
                type: 'text',
                required: true,
              },
              {
                name: 'problemDescribed',
                label: 'Problem described',
                type: 'long-text',
                required: true,
              },
              {
                name: 'visitReference',
                label: 'Visit reference',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'remote-fix-rate',
      title: 'Remote fix rate',
      intro: 'How often no visit was needed.',
      notes: [
        {
          heading: 'Try first',
          text: 'Restarting a router costs a minute. A trip costs an hour.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'send-setup-instructions',
      title: 'Send setup instructions',
      intro: 'Step by step, for the customer to follow.',
      submit: 'Send them',
      done: 'The instructions are on their way.',
      steps: [
        {
          name: 'Instructions',
          schema: {
            fields: [
              {
                name: 'recipient',
                label: 'Recipient',
                type: 'email',
                required: true,
              },
              {
                name: 'productSetUp',
                label: 'Product to set up',
                type: 'text',
                required: true,
              },
              { name: 'extraHints', label: 'Extra hints', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
