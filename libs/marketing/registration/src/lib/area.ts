// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const marketingArea: AreaRegistration = {
  path: 'marketing',
  isForStaff: true,
  forVisitors: ['partners'],
  domains: [
    'plan',
    'campaigns',
    'landing-pages',
    'newsletters',
    'customer-journeys',
    'coupons',
    'contests',
    'launches',
    'partners',
    'creators',
    'recommendations',
    'spin-and-win',
    'price-comparison',
    'brand-kit',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'marketing',
    {
      plan: ['running-campaigns'],
      campaigns: ['campaign-result'],
      newsletters: ['newsletter-result'],
      coupons: ['coupons-used'],
      contests: ['running-contest'],
      launches: ['launch-countdown'],
      partners: ['partner-link'],
      'spin-and-win': ['wheel-of-offers', 'scratch-card', 'advent-calendar'],
      'price-comparison': ['feed-health'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
