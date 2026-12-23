// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/members-joining': () =>
    import('@marketplace/organization/home/widget-members-joining').then(
      (m) => m.MembersJoiningWidget,
    ),
  'home/account-health': () =>
    import('@marketplace/organization/home/widget-account-health').then(
      (m) => m.AccountHealthWidget,
    ),
  'home/setup-steps': () =>
    import('@marketplace/organization/home/widget-setup-steps').then(
      (m) => m.SetupStepsWidget,
    ),
  'units/unit-switcher': () =>
    import('@marketplace/organization/units/widget-unit-switcher').then(
      (m) => m.UnitSwitcherWidget,
    ),
  'units/units-without-approver': () =>
    import(
      '@marketplace/organization/units/widget-units-without-approver'
    ).then((m) => m.UnitsWithoutApproverWidget),
  'units/unit-spending': () =>
    import('@marketplace/organization/units/widget-unit-spending').then(
      (m) => m.UnitSpendingWidget,
    ),
  'members/my-colleagues': () =>
    import('@marketplace/organization/members/widget-my-colleagues').then(
      (m) => m.MyColleaguesWidget,
    ),
  'members/inactive-members': () =>
    import('@marketplace/organization/members/widget-inactive-members').then(
      (m) => m.InactiveMembersWidget,
    ),
  'members/invite-status': () =>
    import('@marketplace/organization/members/widget-invite-status').then(
      (m) => m.InviteStatusWidget,
    ),
  'roles/my-permissions': () =>
    import('@marketplace/organization/roles/widget-my-permissions').then(
      (m) => m.MyPermissionsWidget,
    ),
  'roles/roles-without-holders': () =>
    import('@marketplace/organization/roles/widget-roles-without-holders').then(
      (m) => m.RolesWithoutHoldersWidget,
    ),
  'roles/risky-combinations': () =>
    import('@marketplace/organization/roles/widget-risky-combinations').then(
      (m) => m.RiskyCombinationsWidget,
    ),
  'approval-rules/who-approves-this': () =>
    import(
      '@marketplace/organization/approval-rules/widget-who-approves-this'
    ).then((m) => m.WhoApprovesThisWidget),
  'approval-rules/rule-conflicts': () =>
    import(
      '@marketplace/organization/approval-rules/widget-rule-conflicts'
    ).then((m) => m.RuleConflictsWidget),
  'approval-rules/slow-approvals': () =>
    import(
      '@marketplace/organization/approval-rules/widget-slow-approvals'
    ).then((m) => m.SlowApprovalsWidget),
  'spending-limits/my-remaining-limit': () =>
    import(
      '@marketplace/organization/spending-limits/widget-my-remaining-limit'
    ).then((m) => m.MyRemainingLimitWidget),
  'spending-limits/near-the-limit': () =>
    import(
      '@marketplace/organization/spending-limits/widget-near-the-limit'
    ).then((m) => m.NearTheLimitWidget),
  'spending-limits/raise-requests': () =>
    import(
      '@marketplace/organization/spending-limits/widget-raise-requests'
    ).then((m) => m.RaiseRequestsWidget),
  'delegations/who-covers-for-whom': () =>
    import(
      '@marketplace/organization/delegations/widget-who-covers-for-whom'
    ).then((m) => m.WhoCoversForWhomWidget),
  'delegations/starting-soon': () =>
    import('@marketplace/organization/delegations/widget-starting-soon').then(
      (m) => m.StartingSoonWidget,
    ),
  'delegations/my-delegation': () =>
    import('@marketplace/organization/delegations/widget-my-delegation').then(
      (m) => m.MyDelegationWidget,
    ),
  'payment-terms/credit-left': () =>
    import('@marketplace/organization/payment-terms/widget-credit-left').then(
      (m) => m.CreditLeftWidget,
    ),
  'payment-terms/overdue-total': () =>
    import('@marketplace/organization/payment-terms/widget-overdue-total').then(
      (m) => m.OverdueTotalWidget,
    ),
  'payment-terms/next-due-date': () =>
    import('@marketplace/organization/payment-terms/widget-next-due-date').then(
      (m) => m.NextDueDateWidget,
    ),
  'tax-exemptions/certificates-expiring': () =>
    import(
      '@marketplace/organization/tax-exemptions/widget-certificates-expiring'
    ).then((m) => m.CertificatesExpiringWidget),
  'tax-exemptions/covered-regions': () =>
    import(
      '@marketplace/organization/tax-exemptions/widget-covered-regions'
    ).then((m) => m.CoveredRegionsWidget),
  'tax-exemptions/review-state': () =>
    import('@marketplace/organization/tax-exemptions/widget-review-state').then(
      (m) => m.ReviewStateWidget,
    ),
  'account-contacts/my-account-manager': () =>
    import(
      '@marketplace/organization/account-contacts/widget-my-account-manager'
    ).then((m) => m.MyAccountManagerWidget),
  'account-contacts/escalation-contact': () =>
    import(
      '@marketplace/organization/account-contacts/widget-escalation-contact'
    ).then((m) => m.EscalationContactWidget),
  'account-contacts/open-conversations': () =>
    import(
      '@marketplace/organization/account-contacts/widget-open-conversations'
    ).then((m) => m.OpenConversationsWidget),
  'standing-instructions/active-instructions': () =>
    import(
      '@marketplace/organization/standing-instructions/widget-active-instructions'
    ).then((m) => m.ActiveInstructionsWidget),
  'standing-instructions/unread-changes': () =>
    import(
      '@marketplace/organization/standing-instructions/widget-unread-changes'
    ).then((m) => m.UnreadChangesWidget),
  'standing-instructions/unit-exceptions': () =>
    import(
      '@marketplace/organization/standing-instructions/widget-unit-exceptions'
    ).then((m) => m.UnitExceptionsWidget),
  'account-documents/missing-documents': () =>
    import(
      '@marketplace/organization/account-documents/widget-missing-documents'
    ).then((m) => m.MissingDocumentsWidget),
  'account-documents/recently-filed': () =>
    import(
      '@marketplace/organization/account-documents/widget-recently-filed'
    ).then((m) => m.RecentlyFiledWidget),
  'account-documents/signature-requests': () =>
    import(
      '@marketplace/organization/account-documents/widget-signature-requests'
    ).then((m) => m.SignatureRequestsWidget),
};
