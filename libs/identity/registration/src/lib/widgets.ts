// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/sign-ins-today': () =>
    import('@marketplace/identity/home/widget-sign-ins-today').then(
      (m) => m.SignInsTodayWidget,
    ),
  'home/locked-accounts': () =>
    import('@marketplace/identity/home/widget-locked-accounts').then(
      (m) => m.LockedAccountsWidget,
    ),
  'home/dormant-accounts': () =>
    import('@marketplace/identity/home/widget-dormant-accounts').then(
      (m) => m.DormantAccountsWidget,
    ),
  'single-sign-on/failing-provider': () =>
    import('@marketplace/identity/single-sign-on/widget-failing-provider').then(
      (m) => m.FailingProviderWidget,
    ),
  'single-sign-on/certificate-expiry': () =>
    import(
      '@marketplace/identity/single-sign-on/widget-certificate-expiry'
    ).then((m) => m.CertificateExpiryWidget),
  'single-sign-on/fallback-use': () =>
    import('@marketplace/identity/single-sign-on/widget-fallback-use').then(
      (m) => m.FallbackUseWidget,
    ),
  'provisioning/pending-changes': () =>
    import('@marketplace/identity/provisioning/widget-pending-changes').then(
      (m) => m.PendingChangesWidget,
    ),
  'provisioning/orphan-accounts': () =>
    import('@marketplace/identity/provisioning/widget-orphan-accounts').then(
      (m) => m.OrphanAccountsWidget,
    ),
  'provisioning/last-sync': () =>
    import('@marketplace/identity/provisioning/widget-last-sync').then(
      (m) => m.LastSyncWidget,
    ),
  'role-catalog/unused-permissions': () =>
    import('@marketplace/identity/role-catalog/widget-unused-permissions').then(
      (m) => m.UnusedPermissionsWidget,
    ),
  'role-catalog/wide-roles': () =>
    import('@marketplace/identity/role-catalog/widget-wide-roles').then(
      (m) => m.WideRolesWidget,
    ),
  'role-catalog/recent-changes': () =>
    import('@marketplace/identity/role-catalog/widget-recent-changes').then(
      (m) => m.RecentChangesWidget,
    ),
  'access-requests/waiting-on-me': () =>
    import('@marketplace/identity/access-requests/widget-waiting-on-me').then(
      (m) => m.WaitingOnMeWidget,
    ),
  'access-requests/expiring-grants': () =>
    import('@marketplace/identity/access-requests/widget-expiring-grants').then(
      (m) => m.ExpiringGrantsWidget,
    ),
  'access-requests/my-access': () =>
    import('@marketplace/identity/access-requests/widget-my-access').then(
      (m) => m.MyAccessWidget,
    ),
  'access-reviews/reviews-overdue': () =>
    import('@marketplace/identity/access-reviews/widget-reviews-overdue').then(
      (m) => m.ReviewsOverdueWidget,
    ),
  'access-reviews/items-left': () =>
    import('@marketplace/identity/access-reviews/widget-items-left').then(
      (m) => m.ItemsLeftWidget,
    ),
  'access-reviews/risky-grants': () =>
    import('@marketplace/identity/access-reviews/widget-risky-grants').then(
      (m) => m.RiskyGrantsWidget,
    ),
  'separation-of-duties/open-conflicts': () =>
    import(
      '@marketplace/identity/separation-of-duties/widget-open-conflicts'
    ).then((m) => m.OpenConflictsWidget),
  'separation-of-duties/exceptions-ending': () =>
    import(
      '@marketplace/identity/separation-of-duties/widget-exceptions-ending'
    ).then((m) => m.ExceptionsEndingWidget),
  'separation-of-duties/top-conflict': () =>
    import(
      '@marketplace/identity/separation-of-duties/widget-top-conflict'
    ).then((m) => m.TopConflictWidget),
  'sessions/concurrent-now': () =>
    import('@marketplace/identity/sessions/widget-concurrent-now').then(
      (m) => m.ConcurrentNowWidget,
    ),
  'sessions/odd-locations': () =>
    import('@marketplace/identity/sessions/widget-odd-locations').then(
      (m) => m.OddLocationsWidget,
    ),
  'sessions/long-sessions': () =>
    import('@marketplace/identity/sessions/widget-long-sessions').then(
      (m) => m.LongSessionsWidget,
    ),
  'authentication-policy/without-second-factor': () =>
    import(
      '@marketplace/identity/authentication-policy/widget-without-second-factor'
    ).then((m) => m.WithoutSecondFactorWidget),
  'authentication-policy/blocked-attempts': () =>
    import(
      '@marketplace/identity/authentication-policy/widget-blocked-attempts'
    ).then((m) => m.BlockedAttemptsWidget),
  'authentication-policy/policy-exceptions': () =>
    import(
      '@marketplace/identity/authentication-policy/widget-policy-exceptions'
    ).then((m) => m.PolicyExceptionsWidget),
  'service-accounts/secrets-ageing': () =>
    import('@marketplace/identity/service-accounts/widget-secrets-ageing').then(
      (m) => m.SecretsAgeingWidget,
    ),
  'service-accounts/unowned-accounts': () =>
    import(
      '@marketplace/identity/service-accounts/widget-unowned-accounts'
    ).then((m) => m.UnownedAccountsWidget),
  'service-accounts/last-used': () =>
    import('@marketplace/identity/service-accounts/widget-last-used').then(
      (m) => m.LastUsedWidget,
    ),
  'delegated-admin/companies-without-admin': () =>
    import(
      '@marketplace/identity/delegated-admin/widget-companies-without-admin'
    ).then((m) => m.CompaniesWithoutAdminWidget),
  'delegated-admin/recent-appointments': () =>
    import(
      '@marketplace/identity/delegated-admin/widget-recent-appointments'
    ).then((m) => m.RecentAppointmentsWidget),
  'delegated-admin/admin-actions': () =>
    import('@marketplace/identity/delegated-admin/widget-admin-actions').then(
      (m) => m.AdminActionsWidget,
    ),
  'activity-trail/sensitive-actions': () =>
    import(
      '@marketplace/identity/activity-trail/widget-sensitive-actions'
    ).then((m) => m.SensitiveActionsWidget),
  'activity-trail/after-hours': () =>
    import('@marketplace/identity/activity-trail/widget-after-hours').then(
      (m) => m.AfterHoursWidget,
    ),
  'activity-trail/export-status': () =>
    import('@marketplace/identity/activity-trail/widget-export-status').then(
      (m) => m.ExportStatusWidget,
    ),
};
