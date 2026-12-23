// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const reportingArea: AreaRegistration = {
  path: 'reporting',
  isForStaff: true,
  domains: [
    'home',
    'builder',
    'dashboards-studio',
    'schedules',
    'data-exports',
    'data-sources',
    'metric-definitions',
    'targets',
    'alerts-on-data',
    'commentary',
    'statements-pack',
    'access-to-data',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'reporting',
    {
      home: ['favourite-reports', 'shared-with-me', 'broken-reports'],
      builder: ['preview-rows', 'query-cost', 'field-suggestions'],
      'dashboards-studio': ['my-dashboard', 'stale-tiles', 'most-viewed'],
      schedules: ['next-delivery', 'failed-deliveries', 'recipient-count'],
      'data-exports': ['ready-downloads', 'running-exports', 'large-exports'],
      'data-sources': ['out-of-date', 'row-counts', 'sensitive-columns'],
      'metric-definitions': [
        'disputed-figures',
        'owners-missing',
        'new-figures',
      ],
      targets: ['off-track', 'nearly-there', 'owner-list'],
      'alerts-on-data': ['fired-today', 'noisy-alerts', 'muted'],
      commentary: ['unanswered', 'latest-notes', 'mentions-of-me'],
      'statements-pack': ['missing-sections', 'due-date', 'reviewers'],
      'access-to-data': ['who-can-see', 'external-shares', 'access-changes'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
