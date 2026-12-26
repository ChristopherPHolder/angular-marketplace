import { TRAFFIC } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TrafficStore } from '@marketplace/insights/traffic/data-access';

/** Who comes by. */
export const routes = pagesOf(
  { domain: 'insights/traffic', access: 'permission', store: TrafficStore },
  [
    { page: 'report', name: 'traffic', report: TRAFFIC },
    {
      page: 'own-list',
      name: 'traffic-sources',
      title: 'Traffic sources',
      intro: 'Where your visitors come from.',
      columns: [
        { name: 'source', label: 'Source', type: 'text' },
        { name: 'visits', label: 'Visits', type: 'number' },
        { name: 'share', label: 'Share', type: 'text' },
        { name: 'bought', label: 'Bought', type: 'number' },
      ],
    },
  ],
);
