// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/sign-ins-today': () =>
    import('@marketplace/identity/home/widget-sign-ins-today').then(
      (m) => m.SignInsTodayWidget,
    ),
  'home/locked-accounts': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Locked accounts',
    empty: 'Nobody is locked out',
    as: 'table',
    filters: [{ name: 'status', value: 'blocked' }],
    link: 'identity/home/account-detail',
    whenEmpty: 'say',
  }),
  'home/dormant-accounts': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Dormant accounts',
    empty: 'Every account is in use',
    as: 'rows',
    sort: 'lastSeenAt',
    filters: [{ name: 'status', value: 'active' }],
    link: 'identity/home/account-detail',
    whenEmpty: 'say',
  }),
  'single-sign-on/failing-provider': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Failing providers',
    empty: 'Every provider answers',
    as: 'rows',
    sort: '-lastRunAt',
    filters: [{ name: 'status', value: 'failing' }],
    link: 'identity/single-sign-on/identity-provider',
    whenEmpty: 'say',
  }),
  'single-sign-on/certificate-expiry': () =>
    import(
      '@marketplace/identity/single-sign-on/widget-certificate-expiry'
    ).then((m) => m.CertificateExpiryWidget),
  'single-sign-on/fallback-use': () =>
    import('@marketplace/identity/single-sign-on/widget-fallback-use').then(
      (m) => m.FallbackUseWidget,
    ),
  'provisioning/pending-changes': preset('records/explorer/record-list', {
    kind: 'sync-run',
    title: 'Pending changes',
    empty: 'No change is pending',
    as: 'table',
    sort: '-startedAt',
    filters: [{ name: 'status', value: 'running' }],
    link: 'identity/provisioning/provisioning-run',
    whenEmpty: 'say',
  }),
  'provisioning/orphan-accounts': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Orphan accounts',
    empty: 'Every account has an owner',
    as: 'table',
    sort: 'joinedAt',
    filters: [{ name: 'status', value: 'invited' }],
    whenEmpty: 'say',
  }),
  'provisioning/last-sync': preset('records/explorer/record-list', {
    kind: 'sync-run',
    title: 'Last syncs',
    empty: 'Nothing has synced',
    as: 'table',
    sort: '-startedAt',
    filters: [],
    link: 'identity/provisioning/provisioning-run',
    whenEmpty: 'say',
  }),
  'role-catalog/unused-permissions': () =>
    import('@marketplace/identity/role-catalog/widget-unused-permissions').then(
      (m) => m.UnusedPermissionsWidget,
    ),
  'role-catalog/wide-roles': () =>
    import('@marketplace/identity/role-catalog/widget-wide-roles').then(
      (m) => m.WideRolesWidget,
    ),
  'role-catalog/recent-changes': preset('records/explorer/record-list', {
    kind: 'policy',
    title: 'Changes in review',
    empty: 'Nothing is being changed',
    as: 'rows',
    sort: 'reviewAt',
    filters: [{ name: 'status', value: 'review' }],
    whenEmpty: 'say',
  }),
  'access-requests/waiting-on-me': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Waiting on me',
    empty: 'Nothing waits for you',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    mine: 'assigneeId',
    link: 'identity/access-requests/access-request',
    whenEmpty: 'say',
  }),
  'access-requests/expiring-grants': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Expiring grants',
    empty: 'No grant ends soon',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'waiting' }],
    link: 'identity/access-requests/access-request',
    whenEmpty: 'say',
  }),
  'access-requests/my-access': preset('records/explorer/record-list', {
    kind: 'role',
    title: 'Roles you can ask for',
    empty: 'There are no roles',
    as: 'grid',
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'access-reviews/reviews-overdue': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'Reviews overdue',
    empty: 'No review is overdue',
    as: 'rows',
    sort: 'lastRunAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'identity/access-reviews/review-campaign',
    whenEmpty: 'say',
  }),
  'access-reviews/items-left': () =>
    import('@marketplace/identity/access-reviews/widget-items-left').then(
      (m) => m.ItemsLeftWidget,
    ),
  'access-reviews/risky-grants': preset('records/explorer/record-list', {
    kind: 'role',
    title: 'Risky grants',
    empty: 'No risky grant',
    as: 'table',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'separation-of-duties/open-conflicts': () =>
    import(
      '@marketplace/identity/separation-of-duties/widget-open-conflicts'
    ).then((m) => m.OpenConflictsWidget),
  'separation-of-duties/exceptions-ending': preset(
    'records/explorer/record-list',
    {
      kind: 'business-rule',
      title: 'Exceptions ending',
      empty: 'No exception ends soon',
      as: 'rows',
      sort: 'validFrom',
      filters: [{ name: 'status', value: 'testing' }],
      link: 'identity/separation-of-duties/conflict-rule',
      whenEmpty: 'say',
    },
  ),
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
  'sessions/long-sessions': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Long sessions',
    empty: 'No long session',
    as: 'table',
    sort: 'lastSeenAt',
    filters: [],
    link: 'identity/sessions/session-detail',
    whenEmpty: 'say',
  }),
  'authentication-policy/without-second-factor': () =>
    import(
      '@marketplace/identity/authentication-policy/widget-without-second-factor'
    ).then((m) => m.WithoutSecondFactorWidget),
  'authentication-policy/blocked-attempts': () =>
    import(
      '@marketplace/identity/authentication-policy/widget-blocked-attempts'
    ).then((m) => m.BlockedAttemptsWidget),
  'authentication-policy/policy-exceptions': preset(
    'records/explorer/record-list',
    {
      kind: 'policy',
      title: 'Policy exceptions',
      empty: 'No exception',
      as: 'table',
      filters: [{ name: 'status', value: 'review' }],
      link: 'identity/authentication-policy/sign-in-policy',
      whenEmpty: 'say',
    },
  ),
  'service-accounts/secrets-ageing': preset('records/explorer/record-list', {
    kind: 'api-key',
    title: 'Secrets ageing',
    empty: 'No secret is old',
    as: 'table',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'active' }],
    link: 'identity/service-accounts/service-account',
    whenEmpty: 'say',
  }),
  'service-accounts/unowned-accounts': () =>
    import(
      '@marketplace/identity/service-accounts/widget-unowned-accounts'
    ).then((m) => m.UnownedAccountsWidget),
  'service-accounts/last-used': preset('records/explorer/record-list', {
    kind: 'api-key',
    title: 'Used lately',
    empty: 'No key was used',
    as: 'table',
    sort: '-lastUsedAt',
    filters: [],
    link: 'identity/service-accounts/service-account',
    whenEmpty: 'say',
  }),
  'delegated-admin/companies-without-admin': () =>
    import(
      '@marketplace/identity/delegated-admin/widget-companies-without-admin'
    ).then((m) => m.CompaniesWithoutAdminWidget),
  'delegated-admin/recent-appointments': preset(
    'records/explorer/record-list',
    {
      kind: 'company',
      title: 'Newest companies',
      empty: 'No appointment yet',
      as: 'grid',
      sort: '-since',
      filters: [],
      link: 'identity/delegated-admin/delegated-administrator',
      whenEmpty: 'say',
    },
  ),
  'delegated-admin/admin-actions': preset('records/explorer/record-breakdown', {
    kind: 'role',
    title: 'Roles by owner',
    empty: 'No role has an owner',
    by: 'ownerName',
    partLabel: 'Owner',
    valueLabel: 'Roles',
    whenEmpty: 'say',
  }),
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
