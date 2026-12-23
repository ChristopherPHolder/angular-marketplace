// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/next-visit': () =>
    import('@marketplace/field-service/home/widget-next-visit').then(
      (m) => m.NextVisitWidget,
    ),
  'home/technician-on-the-way': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'On the way',
    empty: 'Nobody is on the way',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'doing' }],
    whenEmpty: 'say',
  }),
  'home/visit-history': preset('records/explorer/record-list', {
    kind: 'booking',
    title: 'Visit history',
    empty: 'There were no visits',
    as: 'rows',
    sort: '-startsAt',
    filters: [{ name: 'status', value: 'completed' }],
    link: 'field-service/home/service-visit',
    whenEmpty: 'say',
  }),
  'dispatch/gaps-today': preset('records/explorer/record-list', {
    kind: 'booking',
    title: 'To be scheduled',
    empty: 'No gap to fill',
    as: 'rows',
    sort: 'startsAt',
    filters: [{ name: 'status', value: 'requested' }],
    whenEmpty: 'say',
  }),
  'dispatch/running-late': preset('records/explorer/record-list', {
    kind: 'route',
    title: 'On the road',
    empty: 'Nobody is late',
    as: 'table',
    sort: '-startsAt',
    filters: [{ name: 'status', value: 'driving' }],
    link: 'field-service/dispatch/dispatch-slot',
    whenEmpty: 'say',
  }),
  'dispatch/travel-time': preset('records/explorer/record-breakdown', {
    kind: 'route',
    title: 'Distance by state',
    empty: 'Nobody has driven',
    by: 'status',
    sum: 'distance',
    partLabel: 'State',
    valueLabel: 'Kilometres',
    whenEmpty: 'say',
  }),
  'technicians/available-now': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Available now',
    empty: 'Nobody is free',
    as: 'grid',
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    link: 'field-service/technicians/technician-profile',
    whenEmpty: 'say',
  }),
  'technicians/expiring-skills': () =>
    import(
      '@marketplace/field-service/technicians/widget-expiring-skills'
    ).then((m) => m.ExpiringSkillsWidget),
  'technicians/ratings': preset('records/explorer/record-breakdown', {
    kind: 'user',
    title: 'Team by role',
    empty: 'There is no team',
    by: 'role',
    partLabel: 'Role',
    valueLabel: 'People',
    whenEmpty: 'say',
  }),
  'service-catalog/popular-service': () =>
    import(
      '@marketplace/field-service/service-catalog/widget-popular-service'
    ).then((m) => m.PopularServiceWidget),
  'service-catalog/duration-accuracy': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'plan',
      title: 'Services by period',
      empty: 'There are no services',
      by: 'period',
      partLabel: 'Period',
      valueLabel: 'Services',
      whenEmpty: 'say',
    },
  ),
  'service-catalog/add-ons': preset('records/explorer/record-list', {
    kind: 'plan',
    title: 'Add-ons',
    empty: 'There are no add-ons',
    as: 'carousel',
    filters: [],
    link: 'field-service/service-catalog/service-package',
    whenEmpty: 'say',
  }),
  'site-surveys/surveys-pending': preset('records/explorer/record-list', {
    kind: 'form',
    title: 'Surveys pending',
    empty: 'No survey waits',
    as: 'table',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'field-service/site-surveys/site-survey',
    whenEmpty: 'say',
  }),
  'site-surveys/access-notes': preset('records/explorer/record-list', {
    kind: 'address',
    title: 'How to get in',
    empty: 'No notes on access',
    as: 'rows',
    sort: 'label',
    filters: [],
    whenEmpty: 'say',
  }),
  'site-surveys/hazards': () =>
    import('@marketplace/field-service/site-surveys/widget-hazards').then(
      (m) => m.HazardsWidget,
    ),
  'installation-jobs/today-s-installs': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Today’s installs',
    empty: 'No installation today',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'field-service/installation-jobs/installation-job',
    whenEmpty: 'say',
  }),
  'installation-jobs/missing-parts': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Missing parts',
    empty: 'Every part is there',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'waiting' }],
    link: 'field-service/installation-jobs/installation-job',
    whenEmpty: 'say',
  }),
  'installation-jobs/sign-off-pending': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Sign-off pending',
    empty: 'Everything is signed off',
    as: 'table',
    sort: '-placedAt',
    filters: [{ name: 'status', value: 'ready' }],
    whenEmpty: 'say',
  }),
  'parts-on-van/low-on-van': preset('records/explorer/record-list', {
    kind: 'stock-item',
    title: 'Low on the van',
    empty: 'The van is stocked',
    as: 'rows',
    sort: 'quantity',
    filters: [],
    link: 'field-service/parts-on-van/van-stock-record',
    whenEmpty: 'say',
  }),
  'parts-on-van/parts-used': preset('records/explorer/record-breakdown', {
    kind: 'stock-item',
    title: 'Parts by state',
    empty: 'No parts on board',
    by: 'status',
    sum: 'quantity',
    partLabel: 'State',
    valueLabel: 'Parts',
    whenEmpty: 'say',
  }),
  'parts-on-van/reorder': preset('records/explorer/record-list', {
    kind: 'stock-item',
    title: 'To reorder',
    empty: 'Nothing to order',
    as: 'table',
    sort: 'quantity',
    filters: [{ name: 'status', value: 'available' }],
    link: 'field-service/parts-on-van/van-stock-record',
    whenEmpty: 'say',
  }),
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
  'quotes-on-site/quotes-today': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Quotes today',
    empty: 'No quote was asked for',
    as: 'rows',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'requested' }],
    link: 'field-service/quotes-on-site/on-site-quote',
    whenEmpty: 'say',
  }),
  'quotes-on-site/acceptance': () =>
    import('@marketplace/field-service/quotes-on-site/widget-acceptance').then(
      (m) => m.AcceptanceWidget,
    ),
  'quotes-on-site/follow-ups': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Follow up',
    empty: 'Nobody waits to hear from you',
    as: 'table',
    sort: 'validUntil',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'field-service/quotes-on-site/on-site-quote',
    whenEmpty: 'say',
  }),
  'visit-payments/unpaid-visits': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Unpaid visits',
    empty: 'Every visit is paid',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'field-service/visit-payments/visit-invoice',
    whenEmpty: 'say',
  }),
  'visit-payments/taken-today': preset('records/explorer/record-breakdown', {
    kind: 'payment',
    title: 'Taken by method',
    empty: 'Nothing was taken',
    by: 'method',
    sum: 'amount',
    partLabel: 'Method',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'visit-payments/disputes': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Disputes',
    empty: 'Nothing is disputed',
    as: 'rows',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'disputed' }],
    whenEmpty: 'say',
  }),
  'customer-ratings/average-score': () =>
    import(
      '@marketplace/field-service/customer-ratings/widget-average-score'
    ).then((m) => m.AverageScoreWidget),
  'customer-ratings/low-ratings': preset('records/explorer/record-list', {
    kind: 'review',
    title: 'Low ratings',
    empty: 'No rating is low',
    as: 'table',
    sort: 'rating',
    filters: [{ name: 'status', value: 'published' }],
    link: 'field-service/customer-ratings/visit-rating',
    whenEmpty: 'say',
  }),
  'customer-ratings/praise': () =>
    import('@marketplace/field-service/customer-ratings/widget-praise').then(
      (m) => m.PraiseWidget,
    ),
  'remote-help/waiting-customers': preset('records/explorer/record-list', {
    kind: 'conversation',
    title: 'Waiting customers',
    empty: 'Nobody is waiting',
    as: 'rows',
    sort: '-lastMessageAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'field-service/remote-help/remote-session',
    whenEmpty: 'say',
  }),
  'remote-help/saved-visits': preset('records/explorer/record-list', {
    kind: 'booking',
    title: 'Visits saved',
    empty: 'No visit was saved',
    as: 'rows',
    sort: 'startsAt',
    filters: [{ name: 'status', value: 'cancelled' }],
    whenEmpty: 'say',
  }),
  'remote-help/session-length': preset('records/explorer/record-breakdown', {
    kind: 'conversation',
    title: 'Sessions by kind',
    empty: 'There were no sessions',
    by: 'kind',
    partLabel: 'Kind',
    valueLabel: 'Sessions',
    whenEmpty: 'say',
  }),
};
