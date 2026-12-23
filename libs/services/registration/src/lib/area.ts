// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const servicesArea: AreaRegistration = {
  path: 'services',
  isForStaff: false,
  domains: [
    'overview',
    'finance',
    'insurance',
    'inspections',
    'transport',
    'valuation',
    'paperwork',
    'rentals',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'services',
    {
      overview: ['open-service-offers'],
      finance: ['monthly-cost', 'affordable-price'],
      insurance: ['insurance-offer'],
      inspections: ['inspection-offer'],
      transport: ['transport-estimate'],
      valuation: ['valuation-teaser'],
      paperwork: ['paperwork-checklist'],
      rentals: ['rental-price'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'insurance.quote',
      module: 'services/insurance',
      load: () =>
        import('@marketplace/services/insurance/data-access').then(
          (m) => m.insuranceQuote,
        ),
    },
    {
      name: 'transport.quote',
      module: 'services/transport',
      load: () =>
        import('@marketplace/services/transport/data-access').then(
          (m) => m.transportQuote,
        ),
    },
    {
      name: 'valuation.start',
      module: 'services/valuation',
      load: () =>
        import('@marketplace/services/valuation/data-access').then(
          (m) => m.valuationStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
