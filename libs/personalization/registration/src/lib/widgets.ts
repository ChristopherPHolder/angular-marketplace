// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/lift-today': () =>
    import('@marketplace/personalization/home/widget-lift-today').then(
      (m) => m.LiftTodayWidget,
    ),
  'home/traffic-covered': () =>
    import('@marketplace/personalization/home/widget-traffic-covered').then(
      (m) => m.TrafficCoveredWidget,
    ),
  'home/conflicts': preset('records/explorer/record-list', {
    kind: 'experiment',
    title: 'Conflicts',
    empty: 'No conflict',
    as: 'table',
    sort: '-share',
    filters: [{ name: 'status', value: 'running' }],
    whenEmpty: 'say',
  }),
  'audiences/growing-audiences': preset('records/explorer/record-list', {
    kind: 'segment',
    title: 'Growing audiences',
    empty: 'No audience yet',
    as: 'grid',
    sort: '-size',
    filters: [{ name: 'status', value: 'active' }],
    link: 'personalization/audiences/audience',
    whenEmpty: 'say',
  }),
  'audiences/overlap': () =>
    import('@marketplace/personalization/audiences/widget-overlap').then(
      (m) => m.OverlapWidget,
    ),
  'audiences/empty-audiences': () =>
    import(
      '@marketplace/personalization/audiences/widget-empty-audiences'
    ).then((m) => m.EmptyAudiencesWidget),
  'signals/strongest-signal': () =>
    import('@marketplace/personalization/signals/widget-strongest-signal').then(
      (m) => m.StrongestSignalWidget,
    ),
  'signals/missing-data': () =>
    import('@marketplace/personalization/signals/widget-missing-data').then(
      (m) => m.MissingDataWidget,
    ),
  'signals/consent-share': () =>
    import('@marketplace/personalization/signals/widget-consent-share').then(
      (m) => m.ConsentShareWidget,
    ),
  'content-targeting/winning-variant': preset('records/explorer/record-list', {
    kind: 'article',
    title: 'Winning variants',
    empty: 'No winner yet',
    as: 'grid',
    sort: '-views',
    filters: [{ name: 'status', value: 'published' }],
    link: 'personalization/content-targeting/content-variant',
    whenEmpty: 'say',
  }),
  'content-targeting/unseen-variants': () =>
    import(
      '@marketplace/personalization/content-targeting/widget-unseen-variants'
    ).then((m) => m.UnseenVariantsWidget),
  'content-targeting/expiring-targets': preset('records/explorer/record-list', {
    kind: 'article',
    title: 'Coming up',
    empty: 'Nothing is scheduled',
    as: 'table',
    sort: 'publishAt',
    filters: [{ name: 'status', value: 'scheduled' }],
    link: 'personalization/content-targeting/content-variant',
    whenEmpty: 'say',
  }),
  'recommendation-models/click-rate': () =>
    import(
      '@marketplace/personalization/recommendation-models/widget-click-rate'
    ).then((m) => m.ClickRateWidget),
  'recommendation-models/cold-items': () =>
    import(
      '@marketplace/personalization/recommendation-models/widget-cold-items'
    ).then((m) => m.ColdItemsWidget),
  'recommendation-models/strategy-mix': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'business-rule',
      title: 'Strategy mix',
      empty: 'No rule is set',
      by: 'area',
      partLabel: 'Kind',
      valueLabel: 'Rules',
      whenEmpty: 'say',
    },
  ),
  'affinities/rising-interests': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Rising interests',
    empty: 'Nothing is rising',
    as: 'carousel',
    sort: '-listings',
    filters: [],
    link: 'personalization/affinities/affinity-profile',
    whenEmpty: 'say',
  }),
  'affinities/fading-interests': () =>
    import(
      '@marketplace/personalization/affinities/widget-fading-interests'
    ).then((m) => m.FadingInterestsWidget),
  'affinities/cross-sell': () =>
    import('@marketplace/personalization/affinities/widget-cross-sell').then(
      (m) => m.CrossSellWidget,
    ),
  'journeys-onsite/drop-off-step': () =>
    import(
      '@marketplace/personalization/journeys-onsite/widget-drop-off-step'
    ).then((m) => m.DropOffStepWidget),
  'journeys-onsite/people-inside': preset('records/explorer/record-list', {
    kind: 'campaign',
    title: 'Journeys running',
    empty: 'No journey is running',
    as: 'rows',
    sort: '-startsAt',
    filters: [{ name: 'status', value: 'running' }],
    link: 'personalization/journeys-onsite/onsite-journey',
    whenEmpty: 'say',
  }),
  'journeys-onsite/journey-revenue': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'campaign',
      title: 'Journey revenue',
      empty: 'No journey yet',
      by: 'goal',
      sum: 'sales',
      partLabel: 'Aim',
      valueLabel: 'Sales',
      whenEmpty: 'say',
    },
  ),
  'triggered-messages/sent-today': preset('records/explorer/record-breakdown', {
    kind: 'message-template',
    title: 'Sent by channel',
    empty: 'Nothing was sent',
    by: 'channel',
    sum: 'sent',
    partLabel: 'Channel',
    valueLabel: 'Messages',
    whenEmpty: 'say',
  }),
  'triggered-messages/fatigue-risk': preset('records/explorer/record-list', {
    kind: 'segment',
    title: 'Fatigue risk',
    empty: 'Nobody is at risk',
    as: 'rows',
    sort: '-size',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'triggered-messages/top-trigger': preset('records/explorer/record-list', {
    kind: 'message-template',
    title: 'Top triggers',
    empty: 'No message yet',
    as: 'table',
    sort: '-sent',
    filters: [{ name: 'status', value: 'active' }],
    link: 'personalization/triggered-messages/triggered-message',
    whenEmpty: 'say',
  }),
  'consent-preferences/opt-in-trend': () =>
    import(
      '@marketplace/personalization/consent-preferences/widget-opt-in-trend'
    ).then((m) => m.OptInTrendWidget),
  'consent-preferences/purposes-missing': () =>
    import(
      '@marketplace/personalization/consent-preferences/widget-purposes-missing'
    ).then((m) => m.PurposesMissingWidget),
  'consent-preferences/expiring-consent': () =>
    import(
      '@marketplace/personalization/consent-preferences/widget-expiring-consent'
    ).then((m) => m.ExpiringConsentWidget),
  'a-b-tests/significant-results': () =>
    import(
      '@marketplace/personalization/a-b-tests/widget-significant-results'
    ).then((m) => m.SignificantResultsWidget),
  'a-b-tests/running-tests': preset('records/explorer/record-list', {
    kind: 'experiment',
    title: 'Running tests',
    empty: 'No test is running',
    as: 'table',
    filters: [{ name: 'status', value: 'running' }],
    link: 'personalization/a-b-tests/test-result',
    whenEmpty: 'say',
  }),
  'a-b-tests/sample-progress': () =>
    import(
      '@marketplace/personalization/a-b-tests/widget-sample-progress'
    ).then((m) => m.SampleProgressWidget),
  'personal-offers/redeemed-today': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'promotion',
      title: 'Redeemed offers',
      empty: 'Nothing was redeemed',
      by: 'name',
      sum: 'used',
      partLabel: 'Offer',
      valueLabel: 'Redeemed',
      whenEmpty: 'say',
    },
  ),
  'personal-offers/spend-left': () =>
    import(
      '@marketplace/personalization/personal-offers/widget-spend-left'
    ).then((m) => m.SpendLeftWidget),
  'personal-offers/best-segment': preset('records/explorer/record-list', {
    kind: 'segment',
    title: 'Best audiences',
    empty: 'No audience yet',
    as: 'grid',
    sort: '-sizeBefore',
    filters: [],
    whenEmpty: 'say',
  }),
  'profiles/known-share': () =>
    import('@marketplace/personalization/profiles/widget-known-share').then(
      (m) => m.KnownShareWidget,
    ),
  'profiles/duplicate-profiles': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Possible duplicates',
    empty: 'No duplicates found',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'invited' }],
    link: 'personalization/profiles/visitor-profile',
    whenEmpty: 'say',
  }),
  'profiles/recent-merges': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Recently changed',
    empty: 'Nothing changed',
    as: 'table',
    sort: '-lastSeenAt',
    filters: [],
    link: 'personalization/profiles/visitor-profile',
    whenEmpty: 'say',
  }),
};
