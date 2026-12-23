// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/cycle-deadline': () =>
    import('@marketplace/planning/home/widget-cycle-deadline').then(
      (m) => m.CycleDeadlineWidget,
    ),
  'home/inputs-missing': () =>
    import('@marketplace/planning/home/widget-inputs-missing').then(
      (m) => m.InputsMissingWidget,
    ),
  'home/forecast-headline': () =>
    import('@marketplace/planning/home/widget-forecast-headline').then(
      (m) => m.ForecastHeadlineWidget,
    ),
  'demand/biggest-error': () =>
    import('@marketplace/planning/demand/widget-biggest-error').then(
      (m) => m.BiggestErrorWidget,
    ),
  'demand/spiking-items': () =>
    import('@marketplace/planning/demand/widget-spiking-items').then(
      (m) => m.SpikingItemsWidget,
    ),
  'demand/overrides': () =>
    import('@marketplace/planning/demand/widget-overrides').then(
      (m) => m.OverridesWidget,
    ),
  'supply/shortfall-ahead': () =>
    import('@marketplace/planning/supply/widget-shortfall-ahead').then(
      (m) => m.ShortfallAheadWidget,
    ),
  'supply/late-inbound': () =>
    import('@marketplace/planning/supply/widget-late-inbound').then(
      (m) => m.LateInboundWidget,
    ),
  'supply/cover-in-weeks': () =>
    import('@marketplace/planning/supply/widget-cover-in-weeks').then(
      (m) => m.CoverInWeeksWidget,
    ),
  'inventory-targets/overstock': () =>
    import('@marketplace/planning/inventory-targets/widget-overstock').then(
      (m) => m.OverstockWidget,
    ),
  'inventory-targets/understock': () =>
    import('@marketplace/planning/inventory-targets/widget-understock').then(
      (m) => m.UnderstockWidget,
    ),
  'inventory-targets/target-changes': () =>
    import(
      '@marketplace/planning/inventory-targets/widget-target-changes'
    ).then((m) => m.TargetChangesWidget),
  'open-to-buy/left-to-spend': () =>
    import('@marketplace/planning/open-to-buy/widget-left-to-spend').then(
      (m) => m.LeftToSpendWidget,
    ),
  'open-to-buy/committed': () =>
    import('@marketplace/planning/open-to-buy/widget-committed').then(
      (m) => m.CommittedWidget,
    ),
  'open-to-buy/overbought': () =>
    import('@marketplace/planning/open-to-buy/widget-overbought').then(
      (m) => m.OverboughtWidget,
    ),
  'markdowns/aging-stock': () =>
    import('@marketplace/planning/markdowns/widget-aging-stock').then(
      (m) => m.AgingStockWidget,
    ),
  'markdowns/next-wave': () =>
    import('@marketplace/planning/markdowns/widget-next-wave').then(
      (m) => m.NextWaveWidget,
    ),
  'markdowns/margin-given': () =>
    import('@marketplace/planning/markdowns/widget-margin-given').then(
      (m) => m.MarginGivenWidget,
    ),
  'new-products/launches-ahead': () =>
    import('@marketplace/planning/new-products/widget-launches-ahead').then(
      (m) => m.LaunchesAheadWidget,
    ),
  'new-products/early-sales': () =>
    import('@marketplace/planning/new-products/widget-early-sales').then(
      (m) => m.EarlySalesWidget,
    ),
  'new-products/forecast-gap': () =>
    import('@marketplace/planning/new-products/widget-forecast-gap').then(
      (m) => m.ForecastGapWidget,
    ),
  'capacity/space-left': () =>
    import('@marketplace/planning/capacity/widget-space-left').then(
      (m) => m.SpaceLeftWidget,
    ),
  'capacity/peak-week': () =>
    import('@marketplace/planning/capacity/widget-peak-week').then(
      (m) => m.PeakWeekWidget,
    ),
  'capacity/labour-need': () =>
    import('@marketplace/planning/capacity/widget-labour-need').then(
      (m) => m.LabourNeedWidget,
    ),
  'scenarios/best-case': () =>
    import('@marketplace/planning/scenarios/widget-best-case').then(
      (m) => m.BestCaseWidget,
    ),
  'scenarios/worst-case': () =>
    import('@marketplace/planning/scenarios/widget-worst-case').then(
      (m) => m.WorstCaseWidget,
    ),
  'scenarios/key-assumption': () =>
    import('@marketplace/planning/scenarios/widget-key-assumption').then(
      (m) => m.KeyAssumptionWidget,
    ),
  'supplier-collaboration/unconfirmed': () =>
    import(
      '@marketplace/planning/supplier-collaboration/widget-unconfirmed'
    ).then((m) => m.UnconfirmedWidget),
  'supplier-collaboration/capacity-warnings': () =>
    import(
      '@marketplace/planning/supplier-collaboration/widget-capacity-warnings'
    ).then((m) => m.CapacityWarningsWidget),
  'supplier-collaboration/lead-time-shifts': () =>
    import(
      '@marketplace/planning/supplier-collaboration/widget-lead-time-shifts'
    ).then((m) => m.LeadTimeShiftsWidget),
  'lead-times/longest-lead': () =>
    import('@marketplace/planning/lead-times/widget-longest-lead').then(
      (m) => m.LongestLeadWidget,
    ),
  'lead-times/getting-worse': () =>
    import('@marketplace/planning/lead-times/widget-getting-worse').then(
      (m) => m.GettingWorseWidget,
    ),
  'lead-times/disruption-news': () =>
    import('@marketplace/planning/lead-times/widget-disruption-news').then(
      (m) => m.DisruptionNewsWidget,
    ),
  'allocation-planning/starved-stores': () =>
    import(
      '@marketplace/planning/allocation-planning/widget-starved-stores'
    ).then((m) => m.StarvedStoresWidget),
  'allocation-planning/surplus-stores': () =>
    import(
      '@marketplace/planning/allocation-planning/widget-surplus-stores'
    ).then((m) => m.SurplusStoresWidget),
  'allocation-planning/transfers-due': () =>
    import(
      '@marketplace/planning/allocation-planning/widget-transfers-due'
    ).then((m) => m.TransfersDueWidget),
};
