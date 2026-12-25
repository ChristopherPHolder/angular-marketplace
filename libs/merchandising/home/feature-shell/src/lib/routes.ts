import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/merchandising/home/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** What a merchandiser has to do today, and what the storefront shows. */
export const routes = pagesOf(
  {
    domain: 'merchandising/home',
    access: 'permission',
    store: HomeStore,
    views: LISTING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'merchandising-tasks',
      title: 'Merchandising tasks',
      intro: 'Listings that need a hand before shoppers see them.',
    },
    {
      page: 'detail',
      name: 'merchandising-task',
      title: 'Merchandising task',
    },
    {
      page: 'ask',
      name: 'create-a-merchandising-task',
      title: 'Create a merchandising task',
      intro: 'Note what needs fixing, so it isn’t forgotten over the weekend.',
      submit: 'Add the task',
      done: 'The task is on the list.',
      about: 'listing',
      steps: [
        {
          name: 'Task',
          schema: {
            fields: [
              {
                name: 'needsDoing',
                label: 'What needs doing?',
                type: 'text',
                required: true,
              },
              {
                name: 'whereShow',
                label: 'Where does it show?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Home page',
                  'Category page',
                  'Search results',
                  'Campaign',
                ]),
              },
              { name: 'byWhen', label: 'By when', type: 'date' },
            ],
          },
        },
        {
          name: 'Details',
          schema: {
            fields: [
              {
                name: 'whyMatters',
                label: 'Why it matters',
                type: 'long-text',
              },
              {
                name: 'whoShouldTake',
                label: 'Who should take it',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'storefront-overview',
      title: 'Storefront overview',
      intro:
        'What shoppers meet first, and which parts of it pull their weight.',
    },
    {
      page: 'ask',
      name: 'plan-the-week',
      title: 'Plan the week',
      intro: 'Decide what takes the front of the shop for the next seven days.',
      submit: 'Save the plan',
      done: 'Your week is planned.',
      about: 'listing',
      steps: [
        {
          name: 'Week',
          schema: {
            fields: [
              {
                name: 'weekStarting',
                label: 'Week starting',
                type: 'date',
                required: true,
              },
              {
                name: 'themeWeek',
                label: 'Theme of the week',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Front',
          schema: {
            fields: [
              {
                name: 'leadCategory',
                label: 'Lead category',
                type: 'text',
                required: true,
              },
              {
                name: 'secondCategory',
                label: 'Second category',
                type: 'text',
              },
              {
                name: 'keepLastWeeks',
                label: 'Keep last week’s hero',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Notes',
          schema: {
            fields: [
              {
                name: 'teamShouldKnow',
                label: 'What the team should know',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
