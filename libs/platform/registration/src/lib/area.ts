// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const platformArea: AreaRegistration = {
  path: 'platform',
  isForStaff: true,
  domains: [
    'clients',
    'packages',
    'source-catalog',
    'releases',
    'billing',
    'incidents',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'platform',
    {
      clients: ['client-status'],
      packages: ['package-usage'],
      'source-catalog': ['source-popularity'],
      releases: ['release-notice'],
      billing: ['open-bills'],
      incidents: ['incident-notice'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
