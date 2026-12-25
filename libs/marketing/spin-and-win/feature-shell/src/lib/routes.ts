import { pagesOf } from '@marketplace/core/kinds/feature';
import { SpinAndWinStore } from '@marketplace/marketing/spin-and-win/data-access';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';

/** Little games that hand out offers. */
export const routes = pagesOf(
  {
    domain: 'marketing/spin-and-win',
    access: 'permission',
    store: SpinAndWinStore,
    views: PROMOTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'games',
      title: 'Games',
      intro: 'Wheels, scratch cards and calendars that are set up.',
    },
    {
      page: 'change',
      name: 'game-editor',
      title: 'Game editor',
      intro: 'Say what can be won, and how often.',
      submit: 'Save the game',
      done: 'Saved.',
    },
  ],
);
