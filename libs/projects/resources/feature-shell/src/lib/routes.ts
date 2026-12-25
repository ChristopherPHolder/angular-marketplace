import { pagesOf } from '@marketplace/core/kinds/feature';
import { ResourcesStore } from '@marketplace/projects/resources/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Who is free, who is booked, and on what. */
export const routes = pagesOf(
  {
    domain: 'projects/resources',
    access: 'permission',
    store: ResourcesStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'team-capacity',
      title: 'Team capacity',
      intro: 'The team, and how booked everybody is.',
    },
    {
      page: 'detail',
      name: 'person-s-allocation',
      title: "Person's allocation",
    },
    {
      page: 'ask',
      name: 'book-a-person',
      title: 'Book a person',
      intro: 'Reserve somebody’s time for a project.',
      submit: 'Book them',
      done: 'The booking is made.',
      about: 'user',
      steps: [
        {
          name: 'Booking',
          schema: {
            fields: [
              { name: 'person', label: 'Person', type: 'text', required: true },
              {
                name: 'project',
                label: 'Project',
                type: 'text',
                required: true,
              },
              {
                name: 'firstWeek',
                label: 'First week',
                type: 'date',
                required: true,
              },
              {
                name: 'hoursWeek',
                label: 'Hours a week',
                type: 'number',
                required: true,
                min: 1,
                max: 40,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'utilisation',
      title: 'Utilisation',
      intro: 'How much of the available time is planned.',
      notes: [
        {
          heading: 'Not to the brim',
          text: 'Plan four days of five. The fifth goes on questions and surprises.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'request-a-skill',
      title: 'Request a skill',
      intro: 'Ask for somebody who can do what your team cannot.',
      submit: 'Send the request',
      done: 'The resource leads have your request.',
      about: 'user',
      steps: [
        {
          name: 'Need',
          schema: {
            fields: [
              {
                name: 'skillNeeded',
                label: 'Skill needed',
                type: 'text',
                required: true,
              },
              {
                name: 'whichProject',
                label: 'For which project?',
                type: 'text',
                required: true,
              },
              { name: 'fromWhen', label: 'From when', type: 'date' },
              {
                name: 'manyWeeks',
                label: 'For how many weeks',
                type: 'number',
                min: 1,
                max: 52,
              },
            ],
          },
        },
      ],
    },
  ],
);
