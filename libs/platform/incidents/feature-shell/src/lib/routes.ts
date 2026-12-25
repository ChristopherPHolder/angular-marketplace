import { pagesOf } from '@marketplace/core/kinds/feature';
import { IncidentsStore } from '@marketplace/platform/incidents/data-access';

/** When something breaks. */
export const routes = pagesOf(
  {
    domain: 'platform/incidents',
    access: 'permission',
    isAlwaysOn: true,
    store: IncidentsStore,
  },
  [
    {
      page: 'own-list',
      name: 'incidents',
      title: 'Incidents',
      intro: 'What went wrong, and what we did.',
      columns: [
        { name: 'what', label: 'What', type: 'text' },
        { name: 'since', label: 'Since', type: 'date' },
        { name: 'hit', label: 'Hit', type: 'number' },
        { name: 'state', label: 'State', type: 'text' },
      ],
    },
  ],
);
