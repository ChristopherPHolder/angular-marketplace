// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/emissions-trend': () =>
    import('@marketplace/sustainability/home/widget-emissions-trend').then(
      (m) => m.EmissionsTrendWidget,
    ),
  'home/goal-gap': () =>
    import('@marketplace/sustainability/home/widget-goal-gap').then(
      (m) => m.GoalGapWidget,
    ),
  'home/next-report': () =>
    import('@marketplace/sustainability/home/widget-next-report').then(
      (m) => m.NextReportWidget,
    ),
  'emissions/largest-source': () =>
    import('@marketplace/sustainability/emissions/widget-largest-source').then(
      (m) => m.LargestSourceWidget,
    ),
  'emissions/data-gaps': () =>
    import('@marketplace/sustainability/emissions/widget-data-gaps').then(
      (m) => m.DataGapsWidget,
    ),
  'emissions/year-to-date': () =>
    import('@marketplace/sustainability/emissions/widget-year-to-date').then(
      (m) => m.YearToDateWidget,
    ),
  'product-footprint/missing-data': () =>
    import(
      '@marketplace/sustainability/product-footprint/widget-missing-data'
    ).then((m) => m.MissingDataWidget),
  'product-footprint/best-in-class': () =>
    import(
      '@marketplace/sustainability/product-footprint/widget-best-in-class'
    ).then((m) => m.BestInClassWidget),
  'product-footprint/claims-to-check': () =>
    import(
      '@marketplace/sustainability/product-footprint/widget-claims-to-check'
    ).then((m) => m.ClaimsToCheckWidget),
  'green-claims/unproven-claims': () =>
    import(
      '@marketplace/sustainability/green-claims/widget-unproven-claims'
    ).then((m) => m.UnprovenClaimsWidget),
  'green-claims/expiring-proof': () =>
    import(
      '@marketplace/sustainability/green-claims/widget-expiring-proof'
    ).then((m) => m.ExpiringProofWidget),
  'green-claims/flagged-listings': () =>
    import(
      '@marketplace/sustainability/green-claims/widget-flagged-listings'
    ).then((m) => m.FlaggedListingsWidget),
  'packaging-footprint/fees-due': () =>
    import(
      '@marketplace/sustainability/packaging-footprint/widget-fees-due'
    ).then((m) => m.FeesDueWidget),
  'packaging-footprint/recyclable-share': () =>
    import(
      '@marketplace/sustainability/packaging-footprint/widget-recyclable-share'
    ).then((m) => m.RecyclableShareWidget),
  'packaging-footprint/overpacked': () =>
    import(
      '@marketplace/sustainability/packaging-footprint/widget-overpacked'
    ).then((m) => m.OverpackedWidget),
  'circular/waiting-valuation': () =>
    import(
      '@marketplace/sustainability/circular/widget-waiting-valuation'
    ).then((m) => m.WaitingValuationWidget),
  'circular/resale-value': () =>
    import('@marketplace/sustainability/circular/widget-resale-value').then(
      (m) => m.ResaleValueWidget,
    ),
  'circular/items-diverted': () =>
    import('@marketplace/sustainability/circular/widget-items-diverted').then(
      (m) => m.ItemsDivertedWidget,
    ),
  'supplier-footprint/overdue-suppliers': () =>
    import(
      '@marketplace/sustainability/supplier-footprint/widget-overdue-suppliers'
    ).then((m) => m.OverdueSuppliersWidget),
  'supplier-footprint/highest-impact': () =>
    import(
      '@marketplace/sustainability/supplier-footprint/widget-highest-impact'
    ).then((m) => m.HighestImpactWidget),
  'supplier-footprint/improved': () =>
    import(
      '@marketplace/sustainability/supplier-footprint/widget-improved'
    ).then((m) => m.ImprovedWidget),
  'offsets/balance-left': () =>
    import('@marketplace/sustainability/offsets/widget-balance-left').then(
      (m) => m.BalanceLeftWidget,
    ),
  'offsets/project-mix': () =>
    import('@marketplace/sustainability/offsets/widget-project-mix').then(
      (m) => m.ProjectMixWidget,
    ),
  'offsets/customer-contributions': () =>
    import(
      '@marketplace/sustainability/offsets/widget-customer-contributions'
    ).then((m) => m.CustomerContributionsWidget),
  'low-impact-delivery/chosen-green': () =>
    import(
      '@marketplace/sustainability/low-impact-delivery/widget-chosen-green'
    ).then((m) => m.ChosenGreenWidget),
  'low-impact-delivery/saved-emissions': () =>
    import(
      '@marketplace/sustainability/low-impact-delivery/widget-saved-emissions'
    ).then((m) => m.SavedEmissionsWidget),
  'low-impact-delivery/eligible-lanes': () =>
    import(
      '@marketplace/sustainability/low-impact-delivery/widget-eligible-lanes'
    ).then((m) => m.EligibleLanesWidget),
  'repairability/parts-available': () =>
    import(
      '@marketplace/sustainability/repairability/widget-parts-available'
    ).then((m) => m.PartsAvailableWidget),
  'repairability/low-scores': () =>
    import('@marketplace/sustainability/repairability/widget-low-scores').then(
      (m) => m.LowScoresWidget,
    ),
  'repairability/requests': () =>
    import('@marketplace/sustainability/repairability/widget-requests').then(
      (m) => m.RequestsWidget,
    ),
  'waste/sorting-errors': () =>
    import('@marketplace/sustainability/waste/widget-sorting-errors').then(
      (m) => m.SortingErrorsWidget,
    ),
  'waste/next-collection': () =>
    import('@marketplace/sustainability/waste/widget-next-collection').then(
      (m) => m.NextCollectionWidget,
    ),
  'waste/cost-of-waste': () =>
    import('@marketplace/sustainability/waste/widget-cost-of-waste').then(
      (m) => m.CostOfWasteWidget,
    ),
  'disclosures/missing-data-points': () =>
    import(
      '@marketplace/sustainability/disclosures/widget-missing-data-points'
    ).then((m) => m.MissingDataPointsWidget),
  'disclosures/due-date': () =>
    import('@marketplace/sustainability/disclosures/widget-due-date').then(
      (m) => m.DueDateWidget,
    ),
  'disclosures/assurance-state': () =>
    import(
      '@marketplace/sustainability/disclosures/widget-assurance-state'
    ).then((m) => m.AssuranceStateWidget),
};
