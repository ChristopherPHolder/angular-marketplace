import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReplaysStore } from '@marketplace/live/replays/data-access';
import { LIVE_SHOW_VIEWS } from '@marketplace/entities/live-show/ui';

/** Shows you missed. */
export const routes = pagesOf(
  { domain: 'live/replays', store: ReplaysStore, views: LIVE_SHOW_VIEWS },
  [
    {
      page: 'list',
      name: 'replays',
      title: 'Replays',
      intro: 'Past shows, to watch whenever you like.',
      always: { status: 'ended' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'replay',
      title: 'Replay',
    },
  ],
);
