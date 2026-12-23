// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/covers-active': () =>
    import('@marketplace/insurance/home/widget-covers-active').then(
      (m) => m.CoversActiveWidget,
    ),
  'home/premium-today': preset('records/explorer/record-breakdown', {
    kind: 'cover',
    title: 'Premiums by product',
    empty: 'No premiums yet',
    by: 'product',
    sum: 'premium',
    partLabel: 'Product',
    valueLabel: 'Premium',
    whenEmpty: 'say',
  }),
  'home/claims-open': preset('records/explorer/record-list', {
    kind: 'claim',
    title: 'Open claims',
    empty: 'No claim is open',
    as: 'rows',
    sort: 'answerBy',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'products/best-seller': () =>
    import('@marketplace/insurance/products/widget-best-seller').then(
      (m) => m.BestSellerWidget,
    ),
  'products/loss-ratio': preset('records/explorer/record-breakdown', {
    kind: 'cover',
    title: 'Cover against premium',
    empty: 'No covers yet',
    by: 'product',
    sum: 'insured',
    partLabel: 'Product',
    valueLabel: 'Insured',
    whenEmpty: 'say',
  }),
  'products/attach-rate': () =>
    import('@marketplace/insurance/products/widget-attach-rate').then(
      (m) => m.AttachRateWidget,
    ),
  'quotes/quotes-open': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Open quotes',
    empty: 'No quote is open',
    as: 'rows',
    sort: 'validUntil',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'insurance/quotes/cover-quote',
    whenEmpty: 'say',
  }),
  'quotes/conversion-today': () =>
    import('@marketplace/insurance/quotes/widget-conversion-today').then(
      (m) => m.ConversionTodayWidget,
    ),
  'quotes/referrals': () =>
    import('@marketplace/insurance/quotes/widget-referrals').then(
      (m) => m.ReferralsWidget,
    ),
  'underwriting/waiting-risks': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Risks waiting',
    empty: 'No risk is waiting',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'insurance/underwriting/referred-risk',
    whenEmpty: 'say',
  }),
  'underwriting/decision-time': () =>
    import('@marketplace/insurance/underwriting/widget-decision-time').then(
      (m) => m.DecisionTimeWidget,
    ),
  'underwriting/declined-share': () =>
    import('@marketplace/insurance/underwriting/widget-declined-share').then(
      (m) => m.DeclinedShareWidget,
    ),
  'claims-handling/new-losses': () =>
    import('@marketplace/insurance/claims-handling/widget-new-losses').then(
      (m) => m.NewLossesWidget,
    ),
  'claims-handling/reserve-total': preset('records/explorer/record-breakdown', {
    kind: 'claim',
    title: 'Reserved for claims',
    empty: 'Nothing is reserved',
    by: 'status',
    sum: 'amount',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'claims-handling/oldest-claim': () =>
    import('@marketplace/insurance/claims-handling/widget-oldest-claim').then(
      (m) => m.OldestClaimWidget,
    ),
  'assessors/assessments-due': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Assessments due',
    empty: 'Nothing is due',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'doing' }],
    whenEmpty: 'say',
  }),
  'assessors/available-assessors': preset('records/explorer/record-list', {
    kind: 'partner',
    title: 'Available assessors',
    empty: 'Nobody is free',
    as: 'grid',
    sort: 'orders',
    filters: [{ name: 'status', value: 'active' }],
    link: 'insurance/assessors/loss-assessor',
    whenEmpty: 'say',
  }),
  'assessors/average-estimate': () =>
    import('@marketplace/insurance/assessors/widget-average-estimate').then(
      (m) => m.AverageEstimateWidget,
    ),
  'premiums/overdue-premiums': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Overdue premiums',
    empty: 'Everybody has paid',
    as: 'table',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'failed' }],
    link: 'insurance/premiums/premium-invoice',
    whenEmpty: 'say',
  }),
  'premiums/collected-share': () =>
    import('@marketplace/insurance/premiums/widget-collected-share').then(
      (m) => m.CollectedShareWidget,
    ),
  'premiums/refunds-due': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Refunds due',
    empty: 'No refund is due',
    as: 'rows',
    sort: '-amount',
    filters: [{ name: 'status', value: 'disputed' }],
    link: 'insurance/premiums/premium-invoice',
    whenEmpty: 'say',
  }),
  'renewals-desk/due-this-week': () =>
    import('@marketplace/insurance/renewals-desk/widget-due-this-week').then(
      (m) => m.DueThisWeekWidget,
    ),
  'renewals-desk/retention': () =>
    import('@marketplace/insurance/renewals-desk/widget-retention').then(
      (m) => m.RetentionWidget,
    ),
  'renewals-desk/price-complaints': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Price questions',
    empty: 'No complaints',
    as: 'grid',
    sort: '-sentAt',
    filters: [{ name: 'status', value: 'unread' }],
    whenEmpty: 'say',
  }),
  'insurer-partners/capacity-left': () =>
    import('@marketplace/insurance/insurer-partners/widget-capacity-left').then(
      (m) => m.CapacityLeftWidget,
    ),
  'insurer-partners/commission-due': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'partner',
      title: 'Commission due',
      empty: 'Nothing is due',
      by: 'level',
      sum: 'earned',
      partLabel: 'Level',
      valueLabel: 'Amount',
      whenEmpty: 'say',
    },
  ),
  'insurer-partners/contract-renewals': () =>
    import(
      '@marketplace/insurance/insurer-partners/widget-contract-renewals'
    ).then((m) => m.ContractRenewalsWidget),
  'fraud-screening/alerts-today': preset('records/explorer/record-list', {
    kind: 'abuse-report',
    title: 'Fraud alerts',
    empty: 'No alerts today',
    as: 'rows',
    sort: '-reportedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'insurance/fraud-screening/suspicion-file',
    whenEmpty: 'say',
  }),
  'fraud-screening/saved-amount': () =>
    import('@marketplace/insurance/fraud-screening/widget-saved-amount').then(
      (m) => m.SavedAmountWidget,
    ),
  'fraud-screening/linked-claims': preset('records/explorer/record-breakdown', {
    kind: 'abuse-report',
    title: 'Linked alerts',
    empty: 'No alerts yet',
    by: 'subject',
    partLabel: 'Subject',
    valueLabel: 'Alerts',
    whenEmpty: 'say',
  }),
  'certificates-of-cover/unsent-certificates': preset(
    'records/explorer/record-list',
    {
      kind: 'certificate',
      title: 'Unsent certificates',
      empty: 'Everything was sent',
      as: 'table',
      sort: 'issuedAt',
      filters: [{ name: 'status', value: 'pending' }],
      link: 'insurance/certificates-of-cover/cover-certificate',
      whenEmpty: 'say',
    },
  ),
  'certificates-of-cover/downloads': preset('records/explorer/record-list', {
    kind: 'certificate',
    title: 'Ready to download',
    empty: 'No certificates yet',
    as: 'grid',
    sort: '-issuedAt',
    filters: [{ name: 'status', value: 'valid' }],
    link: 'insurance/certificates-of-cover/cover-certificate',
    whenEmpty: 'say',
  }),
  'certificates-of-cover/verification-checks': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'certificate',
      title: 'Checks by state',
      empty: 'No certificates yet',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Certificates',
      whenEmpty: 'say',
    },
  ),
  'reserves/reserve-change': preset('records/explorer/record-breakdown', {
    kind: 'ledger-entry',
    title: 'Change of reserves',
    empty: 'No bookings yet',
    by: 'side',
    sum: 'amount',
    partLabel: 'Side',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'reserves/shortfall-risk': () =>
    import('@marketplace/insurance/reserves/widget-shortfall-risk').then(
      (m) => m.ShortfallRiskWidget,
    ),
  'reserves/large-losses': preset('records/explorer/record-list', {
    kind: 'claim',
    title: 'Large losses',
    empty: 'No large losses',
    as: 'table',
    sort: '-amount',
    filters: [{ name: 'status', value: 'escalated' }],
    whenEmpty: 'say',
  }),
};
