import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProgramsStore } from '@marketplace/venues/programs/data-access';
import { VENUE_EVENT_VIEWS } from '@marketplace/entities/venue-event/ui';

/** What happens when, and on which stage. */
export const routes = pagesOf(
  {
    domain: 'venues/programs',
    access: 'permission',
    store: ProgramsStore,
    views: VENUE_EVENT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'program',
      title: 'Program',
      intro: 'Everything that happens, by day and by stage.',
    },
    {
      page: 'change',
      name: 'program-editor',
      title: 'Program editor',
      intro: 'Move talks and acts around until nothing overlaps.',
      submit: 'Save',
      done: 'The program is saved.',
    },
  ],
);
