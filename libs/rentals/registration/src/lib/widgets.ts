// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/out-now': () =>
    import('@marketplace/rentals/home/widget-out-now').then(
      (m) => m.OutNowWidget,
    ),
  'home/due-back': () =>
    import('@marketplace/rentals/home/widget-due-back').then(
      (m) => m.DueBackWidget,
    ),
  'home/overdue-rentals': () =>
    import('@marketplace/rentals/home/widget-overdue-rentals').then(
      (m) => m.OverdueRentalsWidget,
    ),
  'fleet-of-assets/idle-assets': () =>
    import('@marketplace/rentals/fleet-of-assets/widget-idle-assets').then(
      (m) => m.IdleAssetsWidget,
    ),
  'fleet-of-assets/most-rented': () =>
    import('@marketplace/rentals/fleet-of-assets/widget-most-rented').then(
      (m) => m.MostRentedWidget,
    ),
  'fleet-of-assets/in-repair': () =>
    import('@marketplace/rentals/fleet-of-assets/widget-in-repair').then(
      (m) => m.InRepairWidget,
    ),
  'rate-plans/weekend-uplift': () =>
    import('@marketplace/rentals/rate-plans/widget-weekend-uplift').then(
      (m) => m.WeekendUpliftWidget,
    ),
  'rate-plans/average-day-rate': () =>
    import('@marketplace/rentals/rate-plans/widget-average-day-rate').then(
      (m) => m.AverageDayRateWidget,
    ),
  'rate-plans/rate-gaps': () =>
    import('@marketplace/rentals/rate-plans/widget-rate-gaps').then(
      (m) => m.RateGapsWidget,
    ),
  'availability-calendar/free-this-week': () =>
    import(
      '@marketplace/rentals/availability-calendar/widget-free-this-week'
    ).then((m) => m.FreeThisWeekWidget),
  'availability-calendar/conflicts': () =>
    import('@marketplace/rentals/availability-calendar/widget-conflicts').then(
      (m) => m.ConflictsWidget,
    ),
  'availability-calendar/next-handover': () =>
    import(
      '@marketplace/rentals/availability-calendar/widget-next-handover'
    ).then((m) => m.NextHandoverWidget),
  'handovers/next-pickup': () =>
    import('@marketplace/rentals/handovers/widget-next-pickup').then(
      (m) => m.NextPickupWidget,
    ),
  'handovers/unsigned-handovers': () =>
    import('@marketplace/rentals/handovers/widget-unsigned-handovers').then(
      (m) => m.UnsignedHandoversWidget,
    ),
  'handovers/photos-missing': () =>
    import('@marketplace/rentals/handovers/widget-photos-missing').then(
      (m) => m.PhotosMissingWidget,
    ),
  'damage/open-damage': () =>
    import('@marketplace/rentals/damage/widget-open-damage').then(
      (m) => m.OpenDamageWidget,
    ),
  'damage/repair-time': () =>
    import('@marketplace/rentals/damage/widget-repair-time').then(
      (m) => m.RepairTimeWidget,
    ),
  'damage/charges-disputed': () =>
    import('@marketplace/rentals/damage/widget-charges-disputed').then(
      (m) => m.ChargesDisputedWidget,
    ),
  'deposits/to-release': () =>
    import('@marketplace/rentals/deposits/widget-to-release').then(
      (m) => m.ToReleaseWidget,
    ),
  'deposits/held-total': () =>
    import('@marketplace/rentals/deposits/widget-held-total').then(
      (m) => m.HeldTotalWidget,
    ),
  'deposits/disputed-deposits': () =>
    import('@marketplace/rentals/deposits/widget-disputed-deposits').then(
      (m) => m.DisputedDepositsWidget,
    ),
  'late-returns/overdue-today': () =>
    import('@marketplace/rentals/late-returns/widget-overdue-today').then(
      (m) => m.OverdueTodayWidget,
    ),
  'late-returns/fees-earned': () =>
    import('@marketplace/rentals/late-returns/widget-fees-earned').then(
      (m) => m.FeesEarnedWidget,
    ),
  'late-returns/repeat-latecomers': () =>
    import('@marketplace/rentals/late-returns/widget-repeat-latecomers').then(
      (m) => m.RepeatLatecomersWidget,
    ),
  'renter-checks/checks-waiting': () =>
    import('@marketplace/rentals/renter-checks/widget-checks-waiting').then(
      (m) => m.ChecksWaitingWidget,
    ),
  'renter-checks/licences-expiring': () =>
    import('@marketplace/rentals/renter-checks/widget-licences-expiring').then(
      (m) => m.LicencesExpiringWidget,
    ),
  'renter-checks/trusted-renters': () =>
    import('@marketplace/rentals/renter-checks/widget-trusted-renters').then(
      (m) => m.TrustedRentersWidget,
    ),
  'delivery-runs/runs-today': () =>
    import('@marketplace/rentals/delivery-runs/widget-runs-today').then(
      (m) => m.RunsTodayWidget,
    ),
  'delivery-runs/unassigned': () =>
    import('@marketplace/rentals/delivery-runs/widget-unassigned').then(
      (m) => m.UnassignedWidget,
    ),
  'delivery-runs/distance-today': () =>
    import('@marketplace/rentals/delivery-runs/widget-distance-today').then(
      (m) => m.DistanceTodayWidget,
    ),
  'long-term/renewals-due': () =>
    import('@marketplace/rentals/long-term/widget-renewals-due').then(
      (m) => m.RenewalsDueWidget,
    ),
  'long-term/monthly-billing': () =>
    import('@marketplace/rentals/long-term/widget-monthly-billing').then(
      (m) => m.MonthlyBillingWidget,
    ),
  'long-term/mileage-limits': () =>
    import('@marketplace/rentals/long-term/widget-mileage-limits').then(
      (m) => m.MileageLimitsWidget,
    ),
  'asset-returns/arriving-back': () =>
    import('@marketplace/rentals/asset-returns/widget-arriving-back').then(
      (m) => m.ArrivingBackWidget,
    ),
  'asset-returns/ready-to-rent': () =>
    import('@marketplace/rentals/asset-returns/widget-ready-to-rent').then(
      (m) => m.ReadyToRentWidget,
    ),
  'asset-returns/cleaning-queue': () =>
    import('@marketplace/rentals/asset-returns/widget-cleaning-queue').then(
      (m) => m.CleaningQueueWidget,
    ),
};
