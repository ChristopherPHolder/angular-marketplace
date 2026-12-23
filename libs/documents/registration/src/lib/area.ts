// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const documentsArea: AreaRegistration = {
  path: 'documents',
  isForStaff: false,
  domains: [
    'home',
    'library',
    'contracts',
    'clauses',
    'templates',
    'signing',
    'negotiation',
    'data-rooms',
    'scanning',
    'labels',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'documents',
    {
      home: ['papers-to-sign'],
      contracts: ['contracts-that-end-soon'],
      signing: ['waiting-for-signature'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'sign.start',
      module: 'documents/signing',
      signedIn: true,
      load: () =>
        import('@marketplace/documents/signing/data-access').then(
          (m) => m.signStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
