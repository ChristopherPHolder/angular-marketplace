// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const facilitiesArea: AreaRegistration = {
  path: 'facilities',
  isForStaff: true,
  domains: [
    'home',
    'equipment',
    'preventive',
    'contractors',
    'spaces',
    'energy',
    'safety-walks',
    'keys-and-badges',
    'visitors-log',
    'cleaning',
    'spare-supplies',
    'building-incidents',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'facilities',
    {
      home: ['urgent-jobs', 'waiting-parts', 'technicians-out'],
      equipment: ['warranty-ending', 'frequent-failures', 'downtime'],
      preventive: ['due-service', 'overdue', 'next-month-load'],
      contractors: ['on-site-now', 'expiring-insurance', 'response-time'],
      spaces: ['free-now', 'my-booking', 'crowded-floors'],
      energy: ['use-today', 'unusual-use', 'cost-forecast'],
      'safety-walks': ['open-findings', 'next-inspection', 'repeat-issues'],
      'keys-and-badges': ['unreturned', 'expiring', 'visitors-today'],
      'visitors-log': ['expected-today', 'still-inside', 'hosts-to-tell'],
      cleaning: ['next-round', 'missed-areas', 'supplies-low'],
      'spare-supplies': ['running-out', 'pending-requests', 'monthly-spend'],
      'building-incidents': ['open-incidents', 'days-since', 'near-misses'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
