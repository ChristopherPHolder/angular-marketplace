import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReleasesStore } from '@marketplace/platform/releases/data-access';

/** New versions. */
export const routes = pagesOf(
  {
    domain: 'platform/releases',
    access: 'permission',
    isAlwaysOn: true,
    store: ReleasesStore,
  },
  [
    {
      page: 'own-list',
      name: 'releases',
      title: 'Releases',
      intro: 'What we shipped, and who has it.',
      columns: [
        { name: 'version', label: 'Version', type: 'text' },
        { name: 'from', label: 'From', type: 'date' },
        { name: 'answerNew', label: 'What is new', type: 'text' },
        { name: 'markets', label: 'Markets', type: 'number' },
      ],
    },
  ],
);
