// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const rentalsArea: AreaRegistration = {
  path: 'rentals',
  isForStaff: false,
  domains: [
    'home',
    'fleet-of-assets',
    'rate-plans',
    'availability-calendar',
    'handovers',
    'damage',
    'deposits',
    'late-returns',
    'renter-checks',
    'delivery-runs',
    'long-term',
    'asset-returns',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'rentals',
    {
      home: ['out-now', 'due-back', 'overdue-rentals'],
      'fleet-of-assets': ['idle-assets', 'most-rented', 'in-repair'],
      'rate-plans': ['weekend-uplift', 'average-day-rate', 'rate-gaps'],
      'availability-calendar': ['free-this-week', 'conflicts', 'next-handover'],
      handovers: ['next-pickup', 'unsigned-handovers', 'photos-missing'],
      damage: ['open-damage', 'repair-time', 'charges-disputed'],
      deposits: ['to-release', 'held-total', 'disputed-deposits'],
      'late-returns': ['overdue-today', 'fees-earned', 'repeat-latecomers'],
      'renter-checks': [
        'checks-waiting',
        'licences-expiring',
        'trusted-renters',
      ],
      'delivery-runs': ['runs-today', 'unassigned', 'distance-today'],
      'long-term': ['renewals-due', 'monthly-billing', 'mileage-limits'],
      'asset-returns': ['arriving-back', 'ready-to-rent', 'cleaning-queue'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
