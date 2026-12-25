import { WIDGET_PERFORMANCE } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** What each part of a page brings. */
export const routes = pagesOf(
  {
    domain: 'analytics/widget-performance',
    access: 'permission',
    isAlwaysOn: true,
  },
  [{ page: 'report', name: 'widget-performance', report: WIDGET_PERFORMANCE }],
);
