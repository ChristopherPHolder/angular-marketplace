import { pagesOf } from '@marketplace/core/kinds/feature';
import { SearchEnginesStore } from '@marketplace/content/search-engines/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** How the market is found from outside. */
export const routes = pagesOf(
  {
    domain: 'content/search-engines',
    access: 'permission',
    store: SearchEnginesStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'search-engine-check',
      title: 'Search engine check',
      intro: 'Which texts search engines can read well, and which they can’t.',
      notes: [
        {
          heading: 'Titles first',
          text: 'A title under sixty characters that says what the page is about does more than any trick.',
        },
      ],
    },
    {
      page: 'own-list',
      name: 'page-titles',
      title: 'Page titles',
      intro: 'What search engines show for each page.',
      columns: [
        { name: 'page', label: 'Page', type: 'text' },
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'characters', label: 'Characters', type: 'number' },
        { name: 'description', label: 'Description', type: 'text' },
      ],
    },
    {
      page: 'own-list',
      name: 'redirects',
      title: 'Redirects',
      intro: 'Where old addresses lead now, so no link is lost.',
      columns: [
        { name: 'oldAddress', label: 'Old address', type: 'text' },
        { name: 'newAddress', label: 'New address', type: 'text' },
        { name: 'since', label: 'Since', type: 'date' },
        { name: 'visits', label: 'Visits', type: 'number' },
      ],
    },
  ],
);
