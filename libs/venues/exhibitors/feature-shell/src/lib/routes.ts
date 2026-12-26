import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExhibitorsStore } from '@marketplace/venues/exhibitors/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Companies with a stand. */
export const routes = pagesOf(
  {
    domain: 'venues/exhibitors',
    access: 'permission',
    store: ExhibitorsStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'exhibitors',
      title: 'Exhibitors',
      intro: 'Who has a stand, what they ordered, and what they still owe.',
    },
    {
      page: 'detail',
      name: 'exhibitor',
      title: 'Exhibitor',
    },
    {
      page: 'change',
      name: 'stand-planner',
      title: 'Stand planner',
      intro: 'Put stands on the floor and give them to companies.',
      submit: 'Save',
      done: 'The floor plan is saved.',
    },
  ],
);
