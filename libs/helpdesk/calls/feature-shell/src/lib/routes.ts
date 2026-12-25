import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CallsStore } from '@marketplace/helpdesk/calls/data-access';
import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';

/** Phone calls, what was said, and who calls back. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/calls',
    access: 'permission',
    store: CallsStore,
    views: CONVERSATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'call-log',
      title: 'Call log',
      intro: 'Calls in and out, newest first.',
    },
    {
      page: 'detail',
      name: 'call-record',
      title: 'Call record',
    },
    {
      page: 'ask',
      name: 'log-a-call',
      title: 'Log a call',
      intro: 'Note a call while it is fresh in your mind.',
      submit: 'Save the call',
      done: 'The call is logged.',
      about: 'case',
      steps: [
        {
          name: 'Call',
          schema: {
            fields: [
              { name: 'caller', label: 'Caller', type: 'text', required: true },
              { name: 'phoneNumber', label: 'Phone number', type: 'phone' },
              {
                name: 'direction',
                label: 'Direction',
                type: 'choice',
                required: true,
                options: toOptions(['Incoming', 'Outgoing']),
              },
              {
                name: 'wasSaid',
                label: 'What was said',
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
      name: 'call-volume',
      title: 'Call volume',
      intro: 'When the phone rings most.',
      notes: [
        {
          heading: 'Staff the peak',
          text: 'Mondays before noon are busy almost everywhere. Keep meetings away from them.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'schedule-a-callback',
      title: 'Schedule a callback',
      intro: 'Promise a time, and keep it.',
      submit: 'Plan the callback',
      done: 'The callback is planned.',
      about: 'case',
      steps: [
        {
          name: 'Callback',
          schema: {
            fields: [
              {
                name: 'whoCall',
                label: 'Who to call',
                type: 'text',
                required: true,
              },
              {
                name: 'numberDial',
                label: 'Number to dial',
                type: 'phone',
                required: true,
              },
              {
                name: 'dayCall',
                label: 'Day of the call',
                type: 'date',
                required: true,
              },
              { name: 'time', label: 'Time', type: 'time' },
            ],
          },
        },
      ],
    },
  ],
);
