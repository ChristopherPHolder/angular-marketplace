import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExperimentsStore } from '@marketplace/studio/experiments/data-access';
import { MARKET_VIEWS } from '@marketplace/entities/market/ui';

/** Trying two versions. */
export const routes = pagesOf(
  {
    domain: 'studio/experiments',
    access: 'permission',
    isAlwaysOn: true,
    store: ExperimentsStore,
    views: MARKET_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'experiments',
      title: 'Experiments',
      intro: 'What you try, and what wins.',
      columns: [
        { name: 'experiment', label: 'Experiment', type: 'text' },
        { name: 'since', label: 'Since', type: 'date' },
        { name: 'people', label: 'People', type: 'number' },
        { name: 'ahead', label: 'Ahead', type: 'text' },
      ],
    },
    {
      page: 'detail',
      name: 'experiment',
      title: 'Experiment',
    },
    {
      page: 'own-list',
      name: 'feature-flags',
      title: 'Feature flags',
      intro: 'Switch parts on and off without a release.',
      columns: [
        { name: 'flag', label: 'Flag', type: 'text' },
        { name: 'on', label: 'On', type: 'yes' },
        { name: 'answerFor', label: 'For', type: 'text' },
        { name: 'changed', label: 'Changed', type: 'date' },
      ],
    },
  ],
);
