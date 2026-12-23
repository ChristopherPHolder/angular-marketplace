// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const insuranceArea: AreaRegistration = {
  path: 'insurance',
  isForStaff: true,
  domains: [
    'home',
    'products',
    'quotes',
    'underwriting',
    'claims-handling',
    'assessors',
    'premiums',
    'renewals-desk',
    'insurer-partners',
    'fraud-screening',
    'certificates-of-cover',
    'reserves',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
