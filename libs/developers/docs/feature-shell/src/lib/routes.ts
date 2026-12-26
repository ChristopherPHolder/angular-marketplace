import { pagesOf } from '@marketplace/core/kinds/feature';
import { DocsStore } from '@marketplace/developers/docs/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** How to build on the market. */
export const routes = pagesOf(
  { domain: 'developers/docs', store: DocsStore, views: ARTICLE_VIEWS },
  [
    {
      page: 'list',
      name: 'developer-guides',
      title: 'Developer guides',
      intro: 'Step by step, from the first key to the first app in the store.',
      always: { kind: 'guide' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'developer-guide',
      title: 'Developer guide',
    },
    {
      page: 'list',
      name: 'changelog',
      title: 'Changelog',
      intro: 'What changed for developers, newest first.',
      always: { kind: 'news' },
      asCards: true,
    },
  ],
);
