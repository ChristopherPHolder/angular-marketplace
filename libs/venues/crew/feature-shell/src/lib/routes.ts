import { pagesOf } from '@marketplace/core/kinds/feature';
import { CrewStore } from '@marketplace/venues/crew/data-access';
import { SHIFT_VIEWS } from '@marketplace/entities/shift/ui';

/** Who works at an event. */
export const routes = pagesOf(
  {
    domain: 'venues/crew',
    access: 'permission',
    store: CrewStore,
    views: SHIFT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'crew-plan',
      title: 'Crew plan',
      intro: 'Who stands where and when, and which place is still free.',
    },
    {
      page: 'detail',
      name: 'crew-briefing',
      title: 'Crew briefing',
    },
  ],
);
