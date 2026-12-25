import { pagesOf } from '@marketplace/core/kinds/feature';
import { ShowsStore } from '@marketplace/live/shows/data-access';
import { LIVE_SHOW_VIEWS } from '@marketplace/entities/live-show/ui';

/** The programme of live shows. */
export const routes = pagesOf(
  { domain: 'live/shows', store: ShowsStore, views: LIVE_SHOW_VIEWS },
  [
    {
      page: 'list',
      name: 'shows',
      title: 'Shows',
      intro: 'What is on this week, and who hosts it.',
      asCards: true,
    },
    {
      page: 'detail',
      name: 'show',
      title: 'Show',
    },
  ],
);
