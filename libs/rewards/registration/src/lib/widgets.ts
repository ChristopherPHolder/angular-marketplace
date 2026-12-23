// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/points-liability': () =>
    import('@marketplace/rewards/home/widget-points-liability').then(
      (m) => m.PointsLiabilityWidget,
    ),
  'home/active-members': () =>
    import('@marketplace/rewards/home/widget-active-members').then(
      (m) => m.ActiveMembersWidget,
    ),
  'home/redemptions-today': () =>
    import('@marketplace/rewards/home/widget-redemptions-today').then(
      (m) => m.RedemptionsTodayWidget,
    ),
  'earning-rules/cost-of-points': () =>
    import('@marketplace/rewards/earning-rules/widget-cost-of-points').then(
      (m) => m.CostOfPointsWidget,
    ),
  'earning-rules/top-action': () =>
    import('@marketplace/rewards/earning-rules/widget-top-action').then(
      (m) => m.TopActionWidget,
    ),
  'earning-rules/upcoming-bonus': () =>
    import('@marketplace/rewards/earning-rules/widget-upcoming-bonus').then(
      (m) => m.UpcomingBonusWidget,
    ),
  'catalog-of-rewards/most-wanted': () =>
    import('@marketplace/rewards/catalog-of-rewards/widget-most-wanted').then(
      (m) => m.MostWantedWidget,
    ),
  'catalog-of-rewards/stock-of-rewards': () =>
    import(
      '@marketplace/rewards/catalog-of-rewards/widget-stock-of-rewards'
    ).then((m) => m.StockOfRewardsWidget),
  'catalog-of-rewards/new-rewards': () =>
    import('@marketplace/rewards/catalog-of-rewards/widget-new-rewards').then(
      (m) => m.NewRewardsWidget,
    ),
  'redemptions/pending': () =>
    import('@marketplace/rewards/redemptions/widget-pending').then(
      (m) => m.PendingWidget,
    ),
  'redemptions/unusual-activity': () =>
    import('@marketplace/rewards/redemptions/widget-unusual-activity').then(
      (m) => m.UnusualActivityWidget,
    ),
  'redemptions/average-value': () =>
    import('@marketplace/rewards/redemptions/widget-average-value').then(
      (m) => m.AverageValueWidget,
    ),
  'tiers-program/near-next-level': () =>
    import('@marketplace/rewards/tiers-program/widget-near-next-level').then(
      (m) => m.NearNextLevelWidget,
    ),
  'tiers-program/downgrades': () =>
    import('@marketplace/rewards/tiers-program/widget-downgrades').then(
      (m) => m.DowngradesWidget,
    ),
  'tiers-program/perk-use': () =>
    import('@marketplace/rewards/tiers-program/widget-perk-use').then(
      (m) => m.PerkUseWidget,
    ),
  'challenges/joined-today': () =>
    import('@marketplace/rewards/challenges/widget-joined-today').then(
      (m) => m.JoinedTodayWidget,
    ),
  'challenges/completions': () =>
    import('@marketplace/rewards/challenges/widget-completions').then(
      (m) => m.CompletionsWidget,
    ),
  'challenges/ending-soon': () =>
    import('@marketplace/rewards/challenges/widget-ending-soon').then(
      (m) => m.EndingSoonWidget,
    ),
  'referral-program/top-advocates': () =>
    import('@marketplace/rewards/referral-program/widget-top-advocates').then(
      (m) => m.TopAdvocatesWidget,
    ),
  'referral-program/pending-rewards': () =>
    import('@marketplace/rewards/referral-program/widget-pending-rewards').then(
      (m) => m.PendingRewardsWidget,
    ),
  'referral-program/fraud-flags': () =>
    import('@marketplace/rewards/referral-program/widget-fraud-flags').then(
      (m) => m.FraudFlagsWidget,
    ),
  'partner-rewards/points-in': () =>
    import('@marketplace/rewards/partner-rewards/widget-points-in').then(
      (m) => m.PointsInWidget,
    ),
  'partner-rewards/points-out': () =>
    import('@marketplace/rewards/partner-rewards/widget-points-out').then(
      (m) => m.PointsOutWidget,
    ),
  'partner-rewards/due-amount': () =>
    import('@marketplace/rewards/partner-rewards/widget-due-amount').then(
      (m) => m.DueAmountWidget,
    ),
  'store-credit/unused-credit': () =>
    import('@marketplace/rewards/store-credit/widget-unused-credit').then(
      (m) => m.UnusedCreditWidget,
    ),
  'store-credit/issued-today': () =>
    import('@marketplace/rewards/store-credit/widget-issued-today').then(
      (m) => m.IssuedTodayWidget,
    ),
  'store-credit/breakage': () =>
    import('@marketplace/rewards/store-credit/widget-breakage').then(
      (m) => m.BreakageWidget,
    ),
  'gift-programs/unopened-gifts': () =>
    import('@marketplace/rewards/gift-programs/widget-unopened-gifts').then(
      (m) => m.UnopenedGiftsWidget,
    ),
  'gift-programs/budget-used': () =>
    import('@marketplace/rewards/gift-programs/widget-budget-used').then(
      (m) => m.BudgetUsedWidget,
    ),
  'gift-programs/popular-choice': () =>
    import('@marketplace/rewards/gift-programs/widget-popular-choice').then(
      (m) => m.PopularChoiceWidget,
    ),
  'birthdays/celebrating-today': () =>
    import('@marketplace/rewards/birthdays/widget-celebrating-today').then(
      (m) => m.CelebratingTodayWidget,
    ),
  'birthdays/redeemed': () =>
    import('@marketplace/rewards/birthdays/widget-redeemed').then(
      (m) => m.RedeemedWidget,
    ),
  'birthdays/cost': () =>
    import('@marketplace/rewards/birthdays/widget-cost').then(
      (m) => m.CostWidget,
    ),
  'program-terms/unaccepted': () =>
    import('@marketplace/rewards/program-terms/widget-unaccepted').then(
      (m) => m.UnacceptedWidget,
    ),
  'program-terms/next-change': () =>
    import('@marketplace/rewards/program-terms/widget-next-change').then(
      (m) => m.NextChangeWidget,
    ),
  'program-terms/complaints': () =>
    import('@marketplace/rewards/program-terms/widget-complaints').then(
      (m) => m.ComplaintsWidget,
    ),
};
