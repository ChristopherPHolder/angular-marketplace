import { TRAFFIC, TRAFFIC_SOURCES } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TrafficStore } from '@marketplace/insights/traffic/data-access';

/** Who comes by. */
export const routes = pagesOf(
  { domain: 'insights/traffic', access: 'permission', store: TrafficStore },
  [
    { page: 'report', name: 'traffic', report: TRAFFIC },
    { page: 'report', name: 'traffic-sources', report: TRAFFIC_SOURCES },
  ],
);
