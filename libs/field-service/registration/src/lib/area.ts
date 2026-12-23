// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const fieldServiceArea: AreaRegistration = {
  path: 'field-service',
  isForStaff: false,
  domains: [
    'home',
    'dispatch',
    'technicians',
    'service-catalog',
    'site-surveys',
    'installation-jobs',
    'parts-on-van',
    'service-contracts',
    'quotes-on-site',
    'visit-payments',
    'customer-ratings',
    'remote-help',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'field-service',
    {
      home: ['next-visit', 'technician-on-the-way', 'visit-history'],
      dispatch: ['gaps-today', 'running-late', 'travel-time'],
      technicians: ['available-now', 'expiring-skills', 'ratings'],
      'service-catalog': ['popular-service', 'duration-accuracy', 'add-ons'],
      'site-surveys': ['surveys-pending', 'access-notes', 'hazards'],
      'installation-jobs': [
        'today-s-installs',
        'missing-parts',
        'sign-off-pending',
      ],
      'parts-on-van': ['low-on-van', 'parts-used', 'reorder'],
      'service-contracts': ['visits-left', 'renewing-soon', 'response-target'],
      'quotes-on-site': ['quotes-today', 'acceptance', 'follow-ups'],
      'visit-payments': ['unpaid-visits', 'taken-today', 'disputes'],
      'customer-ratings': ['average-score', 'low-ratings', 'praise'],
      'remote-help': ['waiting-customers', 'saved-visits', 'session-length'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
