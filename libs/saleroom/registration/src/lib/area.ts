// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const saleroomArea: AreaRegistration = {
  path: 'saleroom',
  isForStaff: true,
  forVisitors: ['catalogs'],
  domains: [
    'today',
    'sales',
    'consignments',
    'lots',
    'catalogs',
    'bidders',
    'live',
    'absentee-bids',
    'settlement',
    'unsold',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'saleroom',
    {
      today: ['next-sale'],
      sales: ['sale-countdown'],
      consignments: ['consignments-to-answer'],
      lots: ['lots-without-pictures'],
      catalogs: ['catalog-preview'],
      bidders: ['bidders-to-approve'],
      live: ['live-sale'],
      settlement: ['sale-total'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'consignment.start',
      module: 'saleroom/consignments',
      permission: 'saleroom.consignments.manage',
      load: () =>
        import('@marketplace/saleroom/consignments/data-access').then(
          (m) => m.consignmentStart,
        ),
    },
    {
      name: 'absentee-bid.start',
      module: 'saleroom/absentee-bids',
      permission: 'saleroom.absentee-bids.manage',
      load: () =>
        import('@marketplace/saleroom/absentee-bids/data-access').then(
          (m) => m.absenteeBidStart,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
