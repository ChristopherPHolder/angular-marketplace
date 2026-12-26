import { pagesOf } from '@marketplace/core/kinds/feature';
import { GuestListsStore } from '@marketplace/venues/guest-lists/data-access';
import { VENUE_EVENT_VIEWS } from '@marketplace/entities/venue-event/ui';

/** People who come without paying. */
export const routes = pagesOf(
  {
    domain: 'venues/guest-lists',
    access: 'permission',
    store: GuestListsStore,
    views: VENUE_EVENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'guest-list',
      title: 'Guest list',
      intro: 'Who is invited, who said yes, and who is here already.',
    },
    {
      page: 'change',
      name: 'invite-guests',
      title: 'Invite guests',
      intro: 'Paste names, one for each line, or add them one by one.',
      submit: 'Invite them',
      done: 'They are invited.',
    },
  ],
);
