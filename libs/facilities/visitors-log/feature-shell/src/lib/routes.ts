import { pagesOf } from '@marketplace/core/kinds/feature';
import { VisitorsLogStore } from '@marketplace/facilities/visitors-log/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Guests who come and go. */
export const routes = pagesOf(
  {
    domain: 'facilities/visitors-log',
    access: 'permission',
    store: VisitorsLogStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'visitor-passes',
      title: 'Visitor passes',
      intro: 'People expected and on site.',
    },
    {
      page: 'detail',
      name: 'visitor-pass',
      title: 'Visitor pass',
    },
    {
      page: 'ask',
      name: 'register-a-visitor',
      title: 'Register a visitor',
      intro: 'Announce a guest before they arrive.',
      submit: 'Register them',
      done: 'A pass is ready at reception.',
      about: 'user',
      steps: [
        {
          name: 'Visitor',
          schema: {
            fields: [
              {
                name: 'guestName',
                label: 'Guest name',
                type: 'text',
                required: true,
              },
              {
                name: 'companyGuest',
                label: 'Company of the guest',
                type: 'text',
              },
              {
                name: 'dayVisit',
                label: 'Day of visit',
                type: 'date',
                required: true,
              },
              { name: 'host', label: 'Host', type: 'text', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'visitor-traffic',
      title: 'Visitor traffic',
      intro: 'How many guests come, and when.',
      notes: [
        {
          heading: 'Fire drill',
          text: 'The list of who is inside matters most when the alarm sounds.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'sign-a-visitor-out',
      title: 'Sign a visitor out',
      intro: 'Note that a guest has left.',
      submit: 'Sign out',
      done: 'The visit is closed.',
      about: 'user',
      steps: [
        {
          name: 'Departure',
          schema: {
            fields: [
              {
                name: 'visitorName',
                label: 'Visitor name',
                type: 'text',
                required: true,
              },
              {
                name: 'passReturned',
                label: 'Pass returned',
                type: 'yes-no',
                required: true,
              },
              { name: 'left', label: 'Left at', type: 'time' },
            ],
          },
        },
      ],
    },
  ],
);
