// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/next-sale': () =>
    import('@marketplace/saleroom/today/widget-next-sale').then(
      (m) => m.NextSaleWidget,
    ),
  'sales/sale-countdown': () =>
    import('@marketplace/saleroom/sales/widget-sale-countdown').then(
      (m) => m.SaleCountdownWidget,
    ),
  'consignments/consignments-to-answer': () =>
    import(
      '@marketplace/saleroom/consignments/widget-consignments-to-answer'
    ).then((m) => m.ConsignmentsToAnswerWidget),
  'lots/lots-without-pictures': () =>
    import('@marketplace/saleroom/lots/widget-lots-without-pictures').then(
      (m) => m.LotsWithoutPicturesWidget,
    ),
  'catalogs/catalog-preview': () =>
    import('@marketplace/saleroom/catalogs/widget-catalog-preview').then(
      (m) => m.CatalogPreviewWidget,
    ),
  'bidders/bidders-to-approve': () =>
    import('@marketplace/saleroom/bidders/widget-bidders-to-approve').then(
      (m) => m.BiddersToApproveWidget,
    ),
  'live/live-sale': () =>
    import('@marketplace/saleroom/live/widget-live-sale').then(
      (m) => m.LiveSaleWidget,
    ),
  'settlement/sale-total': () =>
    import('@marketplace/saleroom/settlement/widget-sale-total').then(
      (m) => m.SaleTotalWidget,
    ),
};
