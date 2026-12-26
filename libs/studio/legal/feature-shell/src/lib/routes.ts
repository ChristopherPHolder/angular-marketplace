import { pagesOf } from '@marketplace/core/kinds/feature';
import { LegalStore } from '@marketplace/studio/legal/data-access';

/** What the law wants. */
export const routes = pagesOf(
  {
    domain: 'studio/legal',
    access: 'permission',
    isAlwaysOn: true,
    store: LegalStore,
  },
  [
    {
      page: 'own-list',
      name: 'terms-by-country',
      title: 'Terms by country',
      intro: 'Which terms count where.',
      columns: [
        { name: 'country', label: 'Country', type: 'text' },
        { name: 'version', label: 'Version', type: 'text' },
        { name: 'since', label: 'Since', type: 'date' },
        { name: 'daysReturn', label: 'Days to return', type: 'number' },
      ],
    },
    {
      page: 'own-list',
      name: 'required-notices',
      title: 'Required notices',
      intro: 'What has to be said, and where.',
      columns: [
        { name: 'notice', label: 'Notice', type: 'text' },
        { name: 'where', label: 'Where', type: 'text' },
        { name: 'country', label: 'Country', type: 'text' },
      ],
    },
  ],
);
