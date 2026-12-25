import { QUALITY_OF_SERVICE } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** How well people are looked after. */
export const routes = pagesOf(
  {
    domain: 'analytics/service-quality',
    access: 'permission',
    isAlwaysOn: true,
  },
  [{ page: 'report', name: 'quality-of-service', report: QUALITY_OF_SERVICE }],
);
