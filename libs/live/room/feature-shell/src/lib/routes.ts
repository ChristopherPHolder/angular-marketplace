import { pagesOf } from '@marketplace/core/kinds/feature';
import { RoomStore } from '@marketplace/live/room/data-access';
import { LIVE_SHOW_VIEWS } from '@marketplace/entities/live-show/ui';

/** Where a show is watched. */
export const routes = pagesOf(
  { domain: 'live/room', store: RoomStore, views: LIVE_SHOW_VIEWS },
  [
    {
      page: 'overview',
      name: 'watch-a-show',
      title: 'Watch a show',
      intro: 'The show, the offers and the chat on one screen.',
    },
  ],
);
