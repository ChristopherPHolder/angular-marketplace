import { pagesOf } from '@marketplace/core/kinds/feature';
import { SeasonsStore } from '@marketplace/venues/seasons/data-access';
import { SEASON_VIEWS } from '@marketplace/entities/season/ui';

/** One ticket for many evenings. */
export const routes = pagesOf(
  {
    domain: 'venues/seasons',
    access: 'permission',
    store: SeasonsStore,
    views: SEASON_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'season-tickets',
      title: 'Season tickets',
      intro: 'What is on sale for the whole season, and who renewed.',
    },
    {
      page: 'detail',
      name: 'season-ticket',
      title: 'Season ticket',
    },
    {
      page: 'ask',
      name: 'set-up-a-season-ticket',
      title: 'Set up a season ticket',
      intro: 'Choose the evenings, and what somebody saves.',
      submit: 'Put it on sale',
      done: 'It is on sale.',
    },
  ],
);
