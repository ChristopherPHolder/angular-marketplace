// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/workshop-load': () =>
    import('@marketplace/repairs/today/widget-workshop-load').then(
      (m) => m.WorkshopLoadWidget,
    ),
  'intake/waiting-items': () =>
    import('@marketplace/repairs/intake/widget-waiting-items').then(
      (m) => m.WaitingItemsWidget,
    ),
  'grading/grades-this-month': () =>
    import('@marketplace/repairs/grading/widget-grades-this-month').then(
      (m) => m.GradesThisMonthWidget,
    ),
  'jobs/repair-status': () =>
    import('@marketplace/repairs/jobs/widget-repair-status').then(
      (m) => m.RepairStatusWidget,
    ),
  'estimates/estimates-to-approve': () =>
    import('@marketplace/repairs/estimates/widget-estimates-to-approve').then(
      (m) => m.EstimatesToApproveWidget,
    ),
  'spare-parts/missing-parts': () =>
    import('@marketplace/repairs/spare-parts/widget-missing-parts').then(
      (m) => m.MissingPartsWidget,
    ),
  'resale/resale-value': () =>
    import('@marketplace/repairs/resale/widget-resale-value').then(
      (m) => m.ResaleValueWidget,
    ),
  'trade-in/trade-in-value': () =>
    import('@marketplace/repairs/trade-in/widget-trade-in-value').then(
      (m) => m.TradeInValueWidget,
    ),
};
