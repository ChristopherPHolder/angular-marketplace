// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/next-visit': () =>
    import('@marketplace/field-service/home/widget-next-visit').then(
      (m) => m.NextVisitWidget,
    ),
  'home/technician-on-the-way': () =>
    import('@marketplace/field-service/home/widget-technician-on-the-way').then(
      (m) => m.TechnicianOnTheWayWidget,
    ),
  'home/visit-history': () =>
    import('@marketplace/field-service/home/widget-visit-history').then(
      (m) => m.VisitHistoryWidget,
    ),
  'dispatch/gaps-today': () =>
    import('@marketplace/field-service/dispatch/widget-gaps-today').then(
      (m) => m.GapsTodayWidget,
    ),
  'dispatch/running-late': () =>
    import('@marketplace/field-service/dispatch/widget-running-late').then(
      (m) => m.RunningLateWidget,
    ),
  'dispatch/travel-time': () =>
    import('@marketplace/field-service/dispatch/widget-travel-time').then(
      (m) => m.TravelTimeWidget,
    ),
  'technicians/available-now': () =>
    import('@marketplace/field-service/technicians/widget-available-now').then(
      (m) => m.AvailableNowWidget,
    ),
  'technicians/expiring-skills': () =>
    import(
      '@marketplace/field-service/technicians/widget-expiring-skills'
    ).then((m) => m.ExpiringSkillsWidget),
  'technicians/ratings': () =>
    import('@marketplace/field-service/technicians/widget-ratings').then(
      (m) => m.RatingsWidget,
    ),
  'service-catalog/popular-service': () =>
    import(
      '@marketplace/field-service/service-catalog/widget-popular-service'
    ).then((m) => m.PopularServiceWidget),
  'service-catalog/duration-accuracy': () =>
    import(
      '@marketplace/field-service/service-catalog/widget-duration-accuracy'
    ).then((m) => m.DurationAccuracyWidget),
  'service-catalog/add-ons': () =>
    import('@marketplace/field-service/service-catalog/widget-add-ons').then(
      (m) => m.AddOnsWidget,
    ),
  'site-surveys/surveys-pending': () =>
    import(
      '@marketplace/field-service/site-surveys/widget-surveys-pending'
    ).then((m) => m.SurveysPendingWidget),
  'site-surveys/access-notes': () =>
    import('@marketplace/field-service/site-surveys/widget-access-notes').then(
      (m) => m.AccessNotesWidget,
    ),
  'site-surveys/hazards': () =>
    import('@marketplace/field-service/site-surveys/widget-hazards').then(
      (m) => m.HazardsWidget,
    ),
  'installation-jobs/today-s-installs': () =>
    import(
      '@marketplace/field-service/installation-jobs/widget-today-s-installs'
    ).then((m) => m.TodaySInstallsWidget),
  'installation-jobs/missing-parts': () =>
    import(
      '@marketplace/field-service/installation-jobs/widget-missing-parts'
    ).then((m) => m.MissingPartsWidget),
  'installation-jobs/sign-off-pending': () =>
    import(
      '@marketplace/field-service/installation-jobs/widget-sign-off-pending'
    ).then((m) => m.SignOffPendingWidget),
  'parts-on-van/low-on-van': () =>
    import('@marketplace/field-service/parts-on-van/widget-low-on-van').then(
      (m) => m.LowOnVanWidget,
    ),
  'parts-on-van/parts-used': () =>
    import('@marketplace/field-service/parts-on-van/widget-parts-used').then(
      (m) => m.PartsUsedWidget,
    ),
  'parts-on-van/reorder': () =>
    import('@marketplace/field-service/parts-on-van/widget-reorder').then(
      (m) => m.ReorderWidget,
    ),
  'service-contracts/visits-left': () =>
    import(
      '@marketplace/field-service/service-contracts/widget-visits-left'
    ).then((m) => m.VisitsLeftWidget),
  'service-contracts/renewing-soon': () =>
    import(
      '@marketplace/field-service/service-contracts/widget-renewing-soon'
    ).then((m) => m.RenewingSoonWidget),
  'service-contracts/response-target': () =>
    import(
      '@marketplace/field-service/service-contracts/widget-response-target'
    ).then((m) => m.ResponseTargetWidget),
  'quotes-on-site/quotes-today': () =>
    import(
      '@marketplace/field-service/quotes-on-site/widget-quotes-today'
    ).then((m) => m.QuotesTodayWidget),
  'quotes-on-site/acceptance': () =>
    import('@marketplace/field-service/quotes-on-site/widget-acceptance').then(
      (m) => m.AcceptanceWidget,
    ),
  'quotes-on-site/follow-ups': () =>
    import('@marketplace/field-service/quotes-on-site/widget-follow-ups').then(
      (m) => m.FollowUpsWidget,
    ),
  'visit-payments/unpaid-visits': () =>
    import(
      '@marketplace/field-service/visit-payments/widget-unpaid-visits'
    ).then((m) => m.UnpaidVisitsWidget),
  'visit-payments/taken-today': () =>
    import('@marketplace/field-service/visit-payments/widget-taken-today').then(
      (m) => m.TakenTodayWidget,
    ),
  'visit-payments/disputes': () =>
    import('@marketplace/field-service/visit-payments/widget-disputes').then(
      (m) => m.DisputesWidget,
    ),
  'customer-ratings/average-score': () =>
    import(
      '@marketplace/field-service/customer-ratings/widget-average-score'
    ).then((m) => m.AverageScoreWidget),
  'customer-ratings/low-ratings': () =>
    import(
      '@marketplace/field-service/customer-ratings/widget-low-ratings'
    ).then((m) => m.LowRatingsWidget),
  'customer-ratings/praise': () =>
    import('@marketplace/field-service/customer-ratings/widget-praise').then(
      (m) => m.PraiseWidget,
    ),
  'remote-help/waiting-customers': () =>
    import(
      '@marketplace/field-service/remote-help/widget-waiting-customers'
    ).then((m) => m.WaitingCustomersWidget),
  'remote-help/saved-visits': () =>
    import('@marketplace/field-service/remote-help/widget-saved-visits').then(
      (m) => m.SavedVisitsWidget,
    ),
  'remote-help/session-length': () =>
    import('@marketplace/field-service/remote-help/widget-session-length').then(
      (m) => m.SessionLengthWidget,
    ),
};
