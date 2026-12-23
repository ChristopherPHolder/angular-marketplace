// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'facts/fact-table': () =>
    import('@marketplace/product/facts/widget-fact-table').then(
      (m) => m.FactTableWidget,
    ),
  'facts/share-of-a-day': () =>
    import('@marketplace/product/facts/widget-share-of-a-day').then(
      (m) => m.ShareOfADayWidget,
    ),
  'facts/amount-breakdown': () =>
    import('@marketplace/product/facts/widget-amount-breakdown').then(
      (m) => m.AmountBreakdownWidget,
    ),
  'facts/headline-number': () =>
    import('@marketplace/product/facts/widget-headline-number').then(
      (m) => m.HeadlineNumberWidget,
    ),
  'labels/feature-tags': () =>
    import('@marketplace/product/labels/widget-feature-tags').then(
      (m) => m.FeatureTagsWidget,
    ),
  'labels/ingredient-list': () =>
    import('@marketplace/product/labels/widget-ingredient-list').then(
      (m) => m.IngredientListWidget,
    ),
  'labels/suited-for': () =>
    import('@marketplace/product/labels/widget-suited-for').then(
      (m) => m.SuitedForWidget,
    ),
  'records/dated-log': () =>
    import('@marketplace/product/records/widget-dated-log').then(
      (m) => m.DatedLogWidget,
    ),
  'records/entry-table': () =>
    import('@marketplace/product/records/widget-entry-table').then(
      (m) => m.EntryTableWidget,
    ),
  'records/family-tree': () =>
    import('@marketplace/product/records/widget-family-tree').then(
      (m) => m.FamilyTreeWidget,
    ),
  'records/programme': () =>
    import('@marketplace/product/records/widget-programme').then(
      (m) => m.ProgrammeWidget,
    ),
  'scales/class-label': () =>
    import('@marketplace/product/scales/widget-class-label').then(
      (m) => m.ClassLabelWidget,
    ),
  'scales/wear-meter': () =>
    import('@marketplace/product/scales/widget-wear-meter').then(
      (m) => m.WearMeterWidget,
    ),
  'scales/level': () =>
    import('@marketplace/product/scales/widget-level').then(
      (m) => m.LevelWidget,
    ),
  'scales/suitable-range': () =>
    import('@marketplace/product/scales/widget-suitable-range').then(
      (m) => m.SuitableRangeWidget,
    ),
  'scales/profile': () =>
    import('@marketplace/product/scales/widget-profile').then(
      (m) => m.ProfileWidget,
    ),
  'checklists/what-is-included': () =>
    import('@marketplace/product/checklists/widget-what-is-included').then(
      (m) => m.WhatIsIncludedWidget,
    ),
  'checklists/requirements': () =>
    import('@marketplace/product/checklists/widget-requirements').then(
      (m) => m.RequirementsWidget,
    ),
  'compatibility/fits-mine': () =>
    import('@marketplace/product/compatibility/widget-fits-mine').then(
      (m) => m.FitsMineWidget,
    ),
  'compatibility/space-check': () =>
    import('@marketplace/product/compatibility/widget-space-check').then(
      (m) => m.SpaceCheckWidget,
    ),
  'compatibility/combination-check': () =>
    import('@marketplace/product/compatibility/widget-combination-check').then(
      (m) => m.CombinationCheckWidget,
    ),
  'compatibility/code-lookup': () =>
    import('@marketplace/product/compatibility/widget-code-lookup').then(
      (m) => m.CodeLookupWidget,
    ),
  'sizes/size-table': () =>
    import('@marketplace/product/sizes/widget-size-table').then(
      (m) => m.SizeTableWidget,
    ),
  'sizes/size-converter': () =>
    import('@marketplace/product/sizes/widget-size-converter').then(
      (m) => m.SizeConverterWidget,
    ),
  'sizes/size-finder': () =>
    import('@marketplace/product/sizes/widget-size-finder').then(
      (m) => m.SizeFinderWidget,
    ),
  'sizes/how-it-fits': () =>
    import('@marketplace/product/sizes/widget-how-it-fits').then(
      (m) => m.HowItFitsWidget,
    ),
  'sizes/compare-with-mine': () =>
    import('@marketplace/product/sizes/widget-compare-with-mine').then(
      (m) => m.CompareWithMineWidget,
    ),
  'calculators/running-costs': () =>
    import('@marketplace/product/calculators/widget-running-costs').then(
      (m) => m.RunningCostsWidget,
    ),
  'calculators/quantity-needed': () =>
    import('@marketplace/product/calculators/widget-quantity-needed').then(
      (m) => m.QuantityNeededWidget,
    ),
  'calculators/bulk-price': () =>
    import('@marketplace/product/calculators/widget-bulk-price').then(
      (m) => m.BulkPriceWidget,
    ),
  'calculators/return-on-investment': () =>
    import('@marketplace/product/calculators/widget-return-on-investment').then(
      (m) => m.ReturnOnInvestmentWidget,
    ),
  'calculators/range-by-conditions': () =>
    import('@marketplace/product/calculators/widget-range-by-conditions').then(
      (m) => m.RangeByConditionsWidget,
    ),
  'calculators/scaled-amounts': () =>
    import('@marketplace/product/calculators/widget-scaled-amounts').then(
      (m) => m.ScaledAmountsWidget,
    ),
};
