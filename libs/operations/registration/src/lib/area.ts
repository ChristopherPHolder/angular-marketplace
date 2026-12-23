// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const operationsArea: AreaRegistration = {
  path: 'operations',
  isForStaff: true,
  domains: [
    'personalisation',
    'moderation',
    'reported',
    'disputes',
    'fraud',
    'support-desk',
    'people',
    'roles',
    'support-access',
    'seller-admin',
    'order-admin',
    'payment-admin',
    'verification-queue',
    'audit',
    'system',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'operations',
    {
      moderation: ['queue-size'],
      disputes: ['open-disputes'],
      fraud: ['risk-score'],
      'support-desk': ['open-cases'],
      people: ['person-summary'],
      'support-access': ['support-access-banner'],
      system: ['health-light'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
