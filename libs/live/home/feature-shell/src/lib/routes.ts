import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/live/home/data-access';
import { LIVE_SHOW_VIEWS } from '@marketplace/entities/live-show/ui';

/** Selling live, with everybody watching. */
export const routes = pagesOf(
  { domain: 'live/home', store: HomeStore, views: LIVE_SHOW_VIEWS },
  [
    {
      page: 'overview',
      name: 'live-now',
      title: 'Live now',
      intro: 'Shows that run now, and the ones that start soon.',
    },
  ],
);
