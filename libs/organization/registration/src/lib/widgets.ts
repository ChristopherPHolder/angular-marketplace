// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/members-joining': () =>
    import('@marketplace/organization/home/widget-members-joining').then(
      (m) => m.MembersJoiningWidget,
    ),
  'home/account-health': preset('records/explorer/record-breakdown', {
    kind: 'company',
    title: 'Companies by state',
    empty: 'There are no accounts',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Accounts',
    whenEmpty: 'say',
  }),
  'home/setup-steps': () =>
    import('@marketplace/organization/home/widget-setup-steps').then(
      (m) => m.SetupStepsWidget,
    ),
  'units/unit-switcher': () =>
    import('@marketplace/organization/units/widget-unit-switcher').then(
      (m) => m.UnitSwitcherWidget,
    ),
  'units/units-without-approver': preset('records/explorer/record-list', {
    kind: 'address',
    title: 'Places without a contact',
    empty: 'Every place has somebody',
    as: 'rows',
    count: 4,
    sort: 'label',
    filters: [],
    whenEmpty: 'say',
  }),
  'units/unit-spending': preset('records/explorer/record-breakdown', {
    kind: 'company',
    title: 'Units by industry',
    empty: 'No unit is set up',
    by: 'industry',
    partLabel: 'Industry',
    valueLabel: 'Units',
    whenEmpty: 'say',
  }),
  'members/my-colleagues': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'My colleagues',
    empty: 'You are the only one here',
    as: 'grid',
    count: 8,
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    link: 'organization/members/company-member',
    whenEmpty: 'say',
  }),
  'members/inactive-members': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Not seen lately',
    empty: 'Everybody was here lately',
    as: 'table',
    sort: 'lastSeenAt',
    filters: [{ name: 'status', value: 'active' }],
    link: 'organization/members/company-member',
    whenEmpty: 'say',
  }),
  'members/invite-status': preset('records/explorer/record-breakdown', {
    kind: 'user',
    title: 'Invitations and members',
    empty: 'Nobody is invited',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'People',
    whenEmpty: 'say',
  }),
  'roles/my-permissions': preset('records/explorer/record-list', {
    kind: 'role',
    title: 'My roles',
    empty: 'You hold no role',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    link: 'organization/roles/company-role',
    whenEmpty: 'say',
  }),
  'roles/roles-without-holders': preset('records/explorer/record-list', {
    kind: 'role',
    title: 'Roles in draft',
    empty: 'Every role has a holder',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'organization/roles/company-role',
    whenEmpty: 'say',
  }),
  'roles/risky-combinations': () =>
    import('@marketplace/organization/roles/widget-risky-combinations').then(
      (m) => m.RiskyCombinationsWidget,
    ),
  'approval-rules/who-approves-this': () =>
    import(
      '@marketplace/organization/approval-rules/widget-who-approves-this'
    ).then((m) => m.WhoApprovesThisWidget),
  'approval-rules/rule-conflicts': preset('records/explorer/record-list', {
    kind: 'approval-rule',
    title: 'Paused and draft rules',
    empty: 'No rule waits',
    as: 'table',
    sort: 'name',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'organization/approval-rules/approval-rule',
    whenEmpty: 'say',
  }),
  'approval-rules/slow-approvals': () =>
    import(
      '@marketplace/organization/approval-rules/widget-slow-approvals'
    ).then((m) => m.SlowApprovalsWidget),
  'spending-limits/my-remaining-limit': () =>
    import(
      '@marketplace/organization/spending-limits/widget-my-remaining-limit'
    ).then((m) => m.MyRemainingLimitWidget),
  'spending-limits/near-the-limit': preset('records/explorer/record-list', {
    kind: 'budget',
    title: 'Budgets close to the limit',
    empty: 'No budget is near its limit',
    as: 'table',
    count: 5,
    sort: '-spent',
    filters: [{ name: 'status', value: 'active' }],
    link: 'organization/spending-limits/spending-limit',
    whenEmpty: 'say',
  }),
  'spending-limits/raise-requests': () =>
    import(
      '@marketplace/organization/spending-limits/widget-raise-requests'
    ).then((m) => m.RaiseRequestsWidget),
  'delegations/who-covers-for-whom': preset('records/explorer/record-list', {
    kind: 'approval-rule',
    title: 'Who covers',
    empty: 'No cover is set',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'delegations/starting-soon': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Newly added people',
    empty: 'Nobody was added',
    as: 'rows',
    count: 4,
    sort: '-joinedAt',
    filters: [],
    link: 'organization/delegations/delegation',
    whenEmpty: 'say',
  }),
  'delegations/my-delegation': () =>
    import('@marketplace/organization/delegations/widget-my-delegation').then(
      (m) => m.MyDelegationWidget,
    ),
  'payment-terms/credit-left': () =>
    import('@marketplace/organization/payment-terms/widget-credit-left').then(
      (m) => m.CreditLeftWidget,
    ),
  'payment-terms/overdue-total': preset('records/explorer/record-breakdown', {
    kind: 'invoice',
    title: 'Bills by state',
    empty: 'Nothing is owed',
    by: 'status',
    sum: 'total',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'payment-terms/next-due-date': () =>
    import('@marketplace/organization/payment-terms/widget-next-due-date').then(
      (m) => m.NextDueDateWidget,
    ),
  'tax-exemptions/certificates-expiring': preset(
    'records/explorer/record-list',
    {
      kind: 'certificate',
      title: 'Exemptions that end',
      empty: 'No certificate ends soon',
      as: 'rows',
      sort: 'expiresAt',
      filters: [{ name: 'status', value: 'valid' }],
      link: 'organization/tax-exemptions/exemption-certificate',
      whenEmpty: 'say',
    },
  ),
  'tax-exemptions/covered-regions': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'certificate',
      title: 'Certificates by kind',
      empty: 'No certificate is on file',
      by: 'kind',
      partLabel: 'Kind',
      valueLabel: 'Certificates',
      whenEmpty: 'say',
    },
  ),
  'tax-exemptions/review-state': preset('records/explorer/record-list', {
    kind: 'certificate',
    title: 'In review',
    empty: 'Nothing is in review',
    as: 'rows',
    sort: 'issuedAt',
    filters: [{ name: 'status', value: 'pending' }],
    link: 'organization/tax-exemptions/exemption-certificate',
    whenEmpty: 'say',
  }),
  'account-contacts/my-account-manager': preset(
    'records/explorer/record-list',
    {
      kind: 'user',
      title: 'Your account manager',
      empty: 'No manager is assigned yet',
      as: 'rows',
      count: 1,
      sort: 'name',
      filters: [{ name: 'status', value: 'active' }],
      link: 'organization/account-contacts/account-contact',
      whenEmpty: 'say',
    },
  ),
  'account-contacts/escalation-contact': () =>
    import(
      '@marketplace/organization/account-contacts/widget-escalation-contact'
    ).then((m) => m.EscalationContactWidget),
  'account-contacts/open-conversations': preset(
    'records/explorer/record-list',
    {
      kind: 'conversation',
      title: 'Open conversations',
      empty: 'No conversation is open',
      as: 'rows',
      sort: '-lastMessageAt',
      filters: [{ name: 'status', value: 'open' }],
      whenEmpty: 'say',
    },
  ),
  'standing-instructions/active-instructions': preset(
    'records/explorer/record-list',
    {
      kind: 'document',
      title: 'Instructions in force',
      empty: 'No instruction is in force',
      as: 'table',
      sort: '-updatedAt',
      filters: [{ name: 'status', value: 'final' }],
      link: 'organization/standing-instructions/standing-instruction',
      whenEmpty: 'say',
    },
  ),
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
  'account-documents/recently-filed': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Recently filed',
    empty: 'No document was filed',
    as: 'rows',
    count: 5,
    sort: '-updatedAt',
    filters: [],
    link: 'organization/account-documents/company-document',
    whenEmpty: 'say',
  }),
  'account-documents/signature-requests': preset(
    'records/explorer/record-list',
    {
      kind: 'document',
      title: 'Waiting for a signature',
      empty: 'Nothing waits for a signature',
      as: 'rows',
      sort: 'updatedAt',
      filters: [{ name: 'status', value: 'review' }],
      link: 'organization/account-documents/company-document',
      whenEmpty: 'say',
    },
  ),
};
