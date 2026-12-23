// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const fulfilmentArea: AreaRegistration = {
  path: 'fulfilment',
  isForStaff: true,
  domains: [
    'home',
    'sourcing-rules',
    'nodes',
    'availability-promise',
    'splits',
    'backorders',
    'preorders',
    'store-fulfilment',
    'dropship',
    'exceptions',
    'pickup-network',
    'peak-readiness',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'fulfilment',
    {
      home: ['at-risk-orders', 'backlog', 'cut-off-clock'],
      'sourcing-rules': ['split-rate', 'top-source', 'fallbacks-today'],
      nodes: ['capacity-today', 'full-locations', 'opening-hours'],
      'availability-promise': [
        'low-availability',
        'broken-promises',
        'next-replenishment',
      ],
      splits: ['parcels-per-order', 'avoidable-splits', 'waiting-lines'],
      backorders: ['oldest-backorder', 'incoming-stock', 'customers-to-tell'],
      preorders: ['units-reserved', 'launch-countdown', 'allocation-gap'],
      'store-fulfilment': ['waiting-in-store', 'pick-time', 'rejected-share'],
      dropship: ['unacknowledged', 'supplier-delay', 'tracking-gaps'],
      exceptions: ['new-exceptions', 'oldest-open', 'cause-of-the-day'],
      'pickup-network': ['nearest-point', 'shelf-space', 'expiring-holds'],
      'peak-readiness': ['forecast-load', 'open-actions', 'capacity-gap'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
