import { pagesOf } from '@marketplace/core/kinds/feature';
import { AudienceRulesStore } from '@marketplace/studio/audience-rules/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Groups of people. */
export const routes = pagesOf(
  {
    domain: 'studio/audience-rules',
    access: 'permission',
    isAlwaysOn: true,
    store: AudienceRulesStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'audience-rules',
      title: 'Audience rules',
      intro: 'Groups you can show something else to.',
      columns: [
        { name: 'group', label: 'Group', type: 'text' },
        { name: 'who', label: 'Who', type: 'text' },
        { name: 'people', label: 'People', type: 'number' },
      ],
    },
    {
      page: 'detail',
      name: 'audience-rule',
      title: 'Audience rule',
    },
  ],
);
