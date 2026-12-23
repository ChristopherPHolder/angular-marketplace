// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/lift-today': () =>
    import('@marketplace/personalization/home/widget-lift-today').then(
      (m) => m.LiftTodayWidget,
    ),
  'home/traffic-covered': () =>
    import('@marketplace/personalization/home/widget-traffic-covered').then(
      (m) => m.TrafficCoveredWidget,
    ),
  'home/conflicts': () =>
    import('@marketplace/personalization/home/widget-conflicts').then(
      (m) => m.ConflictsWidget,
    ),
  'audiences/growing-audiences': () =>
    import(
      '@marketplace/personalization/audiences/widget-growing-audiences'
    ).then((m) => m.GrowingAudiencesWidget),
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
  'content-targeting/winning-variant': () =>
    import(
      '@marketplace/personalization/content-targeting/widget-winning-variant'
    ).then((m) => m.WinningVariantWidget),
  'content-targeting/unseen-variants': () =>
    import(
      '@marketplace/personalization/content-targeting/widget-unseen-variants'
    ).then((m) => m.UnseenVariantsWidget),
  'content-targeting/expiring-targets': () =>
    import(
      '@marketplace/personalization/content-targeting/widget-expiring-targets'
    ).then((m) => m.ExpiringTargetsWidget),
  'recommendation-models/click-rate': () =>
    import(
      '@marketplace/personalization/recommendation-models/widget-click-rate'
    ).then((m) => m.ClickRateWidget),
  'recommendation-models/cold-items': () =>
    import(
      '@marketplace/personalization/recommendation-models/widget-cold-items'
    ).then((m) => m.ColdItemsWidget),
  'recommendation-models/strategy-mix': () =>
    import(
      '@marketplace/personalization/recommendation-models/widget-strategy-mix'
    ).then((m) => m.StrategyMixWidget),
  'affinities/rising-interests': () =>
    import(
      '@marketplace/personalization/affinities/widget-rising-interests'
    ).then((m) => m.RisingInterestsWidget),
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
  'journeys-onsite/people-inside': () =>
    import(
      '@marketplace/personalization/journeys-onsite/widget-people-inside'
    ).then((m) => m.PeopleInsideWidget),
  'journeys-onsite/journey-revenue': () =>
    import(
      '@marketplace/personalization/journeys-onsite/widget-journey-revenue'
    ).then((m) => m.JourneyRevenueWidget),
  'triggered-messages/sent-today': () =>
    import(
      '@marketplace/personalization/triggered-messages/widget-sent-today'
    ).then((m) => m.SentTodayWidget),
  'triggered-messages/fatigue-risk': () =>
    import(
      '@marketplace/personalization/triggered-messages/widget-fatigue-risk'
    ).then((m) => m.FatigueRiskWidget),
  'triggered-messages/top-trigger': () =>
    import(
      '@marketplace/personalization/triggered-messages/widget-top-trigger'
    ).then((m) => m.TopTriggerWidget),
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
  'a-b-tests/running-tests': () =>
    import('@marketplace/personalization/a-b-tests/widget-running-tests').then(
      (m) => m.RunningTestsWidget,
    ),
  'a-b-tests/sample-progress': () =>
    import(
      '@marketplace/personalization/a-b-tests/widget-sample-progress'
    ).then((m) => m.SampleProgressWidget),
  'personal-offers/redeemed-today': () =>
    import(
      '@marketplace/personalization/personal-offers/widget-redeemed-today'
    ).then((m) => m.RedeemedTodayWidget),
  'personal-offers/spend-left': () =>
    import(
      '@marketplace/personalization/personal-offers/widget-spend-left'
    ).then((m) => m.SpendLeftWidget),
  'personal-offers/best-segment': () =>
    import(
      '@marketplace/personalization/personal-offers/widget-best-segment'
    ).then((m) => m.BestSegmentWidget),
  'profiles/known-share': () =>
    import('@marketplace/personalization/profiles/widget-known-share').then(
      (m) => m.KnownShareWidget,
    ),
  'profiles/duplicate-profiles': () =>
    import(
      '@marketplace/personalization/profiles/widget-duplicate-profiles'
    ).then((m) => m.DuplicateProfilesWidget),
  'profiles/recent-merges': () =>
    import('@marketplace/personalization/profiles/widget-recent-merges').then(
      (m) => m.RecentMergesWidget,
    ),
};
