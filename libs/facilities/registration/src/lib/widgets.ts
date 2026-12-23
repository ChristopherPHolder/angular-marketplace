// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/urgent-jobs': () =>
    import('@marketplace/facilities/home/widget-urgent-jobs').then(
      (m) => m.UrgentJobsWidget,
    ),
  'home/waiting-parts': () =>
    import('@marketplace/facilities/home/widget-waiting-parts').then(
      (m) => m.WaitingPartsWidget,
    ),
  'home/technicians-out': () =>
    import('@marketplace/facilities/home/widget-technicians-out').then(
      (m) => m.TechniciansOutWidget,
    ),
  'equipment/warranty-ending': () =>
    import('@marketplace/facilities/equipment/widget-warranty-ending').then(
      (m) => m.WarrantyEndingWidget,
    ),
  'equipment/frequent-failures': () =>
    import('@marketplace/facilities/equipment/widget-frequent-failures').then(
      (m) => m.FrequentFailuresWidget,
    ),
  'equipment/downtime': () =>
    import('@marketplace/facilities/equipment/widget-downtime').then(
      (m) => m.DowntimeWidget,
    ),
  'preventive/due-service': () =>
    import('@marketplace/facilities/preventive/widget-due-service').then(
      (m) => m.DueServiceWidget,
    ),
  'preventive/overdue': () =>
    import('@marketplace/facilities/preventive/widget-overdue').then(
      (m) => m.OverdueWidget,
    ),
  'preventive/next-month-load': () =>
    import('@marketplace/facilities/preventive/widget-next-month-load').then(
      (m) => m.NextMonthLoadWidget,
    ),
  'contractors/on-site-now': () =>
    import('@marketplace/facilities/contractors/widget-on-site-now').then(
      (m) => m.OnSiteNowWidget,
    ),
  'contractors/expiring-insurance': () =>
    import(
      '@marketplace/facilities/contractors/widget-expiring-insurance'
    ).then((m) => m.ExpiringInsuranceWidget),
  'contractors/response-time': () =>
    import('@marketplace/facilities/contractors/widget-response-time').then(
      (m) => m.ResponseTimeWidget,
    ),
  'spaces/free-now': () =>
    import('@marketplace/facilities/spaces/widget-free-now').then(
      (m) => m.FreeNowWidget,
    ),
  'spaces/my-booking': () =>
    import('@marketplace/facilities/spaces/widget-my-booking').then(
      (m) => m.MyBookingWidget,
    ),
  'spaces/crowded-floors': () =>
    import('@marketplace/facilities/spaces/widget-crowded-floors').then(
      (m) => m.CrowdedFloorsWidget,
    ),
  'energy/use-today': () =>
    import('@marketplace/facilities/energy/widget-use-today').then(
      (m) => m.UseTodayWidget,
    ),
  'energy/unusual-use': () =>
    import('@marketplace/facilities/energy/widget-unusual-use').then(
      (m) => m.UnusualUseWidget,
    ),
  'energy/cost-forecast': () =>
    import('@marketplace/facilities/energy/widget-cost-forecast').then(
      (m) => m.CostForecastWidget,
    ),
  'safety-walks/open-findings': () =>
    import('@marketplace/facilities/safety-walks/widget-open-findings').then(
      (m) => m.OpenFindingsWidget,
    ),
  'safety-walks/next-inspection': () =>
    import('@marketplace/facilities/safety-walks/widget-next-inspection').then(
      (m) => m.NextInspectionWidget,
    ),
  'safety-walks/repeat-issues': () =>
    import('@marketplace/facilities/safety-walks/widget-repeat-issues').then(
      (m) => m.RepeatIssuesWidget,
    ),
  'keys-and-badges/unreturned': () =>
    import('@marketplace/facilities/keys-and-badges/widget-unreturned').then(
      (m) => m.UnreturnedWidget,
    ),
  'keys-and-badges/expiring': () =>
    import('@marketplace/facilities/keys-and-badges/widget-expiring').then(
      (m) => m.ExpiringWidget,
    ),
  'keys-and-badges/visitors-today': () =>
    import(
      '@marketplace/facilities/keys-and-badges/widget-visitors-today'
    ).then((m) => m.VisitorsTodayWidget),
  'visitors-log/expected-today': () =>
    import('@marketplace/facilities/visitors-log/widget-expected-today').then(
      (m) => m.ExpectedTodayWidget,
    ),
  'visitors-log/still-inside': () =>
    import('@marketplace/facilities/visitors-log/widget-still-inside').then(
      (m) => m.StillInsideWidget,
    ),
  'visitors-log/hosts-to-tell': () =>
    import('@marketplace/facilities/visitors-log/widget-hosts-to-tell').then(
      (m) => m.HostsToTellWidget,
    ),
  'cleaning/next-round': () =>
    import('@marketplace/facilities/cleaning/widget-next-round').then(
      (m) => m.NextRoundWidget,
    ),
  'cleaning/missed-areas': () =>
    import('@marketplace/facilities/cleaning/widget-missed-areas').then(
      (m) => m.MissedAreasWidget,
    ),
  'cleaning/supplies-low': () =>
    import('@marketplace/facilities/cleaning/widget-supplies-low').then(
      (m) => m.SuppliesLowWidget,
    ),
  'spare-supplies/running-out': () =>
    import('@marketplace/facilities/spare-supplies/widget-running-out').then(
      (m) => m.RunningOutWidget,
    ),
  'spare-supplies/pending-requests': () =>
    import(
      '@marketplace/facilities/spare-supplies/widget-pending-requests'
    ).then((m) => m.PendingRequestsWidget),
  'spare-supplies/monthly-spend': () =>
    import('@marketplace/facilities/spare-supplies/widget-monthly-spend').then(
      (m) => m.MonthlySpendWidget,
    ),
  'building-incidents/open-incidents': () =>
    import(
      '@marketplace/facilities/building-incidents/widget-open-incidents'
    ).then((m) => m.OpenIncidentsWidget),
  'building-incidents/days-since': () =>
    import('@marketplace/facilities/building-incidents/widget-days-since').then(
      (m) => m.DaysSinceWidget,
    ),
  'building-incidents/near-misses': () =>
    import(
      '@marketplace/facilities/building-incidents/widget-near-misses'
    ).then((m) => m.NearMissesWidget),
};
