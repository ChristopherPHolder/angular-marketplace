// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/open-duties': () =>
    import('@marketplace/compliance/today/widget-open-duties').then(
      (m) => m.OpenDutiesWidget,
    ),
  'recalls/recall-notice': () =>
    import('@marketplace/compliance/recalls/widget-recall-notice').then(
      (m) => m.RecallNoticeWidget,
    ),
  'privacy-requests/privacy-requests-due': () =>
    import(
      '@marketplace/compliance/privacy-requests/widget-privacy-requests-due'
    ).then((m) => m.PrivacyRequestsDueWidget),
  'retention/records-to-delete': () =>
    import('@marketplace/compliance/retention/widget-records-to-delete').then(
      (m) => m.RecordsToDeleteWidget,
    ),
  'product-safety/missing-certificates': () =>
    import(
      '@marketplace/compliance/product-safety/widget-missing-certificates'
    ).then((m) => m.MissingCertificatesWidget),
  'name-checks/hits-to-check': () =>
    import('@marketplace/compliance/name-checks/widget-hits-to-check').then(
      (m) => m.HitsToCheckWidget,
    ),
  'policies/policies-to-confirm': () =>
    import('@marketplace/compliance/policies/widget-policies-to-confirm').then(
      (m) => m.PoliciesToConfirmWidget,
    ),
  'audits/next-audit': () =>
    import('@marketplace/compliance/audits/widget-next-audit').then(
      (m) => m.NextAuditWidget,
    ),
};
