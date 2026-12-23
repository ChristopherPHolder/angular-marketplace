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
  'advice/needs-quiz': () =>
    import('@marketplace/product/advice/widget-needs-quiz').then(
      (m) => m.NeedsQuizWidget,
    ),
  'advice/match-score': () =>
    import('@marketplace/product/advice/widget-match-score').then(
      (m) => m.MatchScoreWidget,
    ),
  'configurator/option-picker': () =>
    import('@marketplace/product/configurator/widget-option-picker').then(
      (m) => m.OptionPickerWidget,
    ),
  'configurator/finish-picker': () =>
    import('@marketplace/product/configurator/widget-finish-picker').then(
      (m) => m.FinishPickerWidget,
    ),
  'configurator/part-builder': () =>
    import('@marketplace/product/configurator/widget-part-builder').then(
      (m) => m.PartBuilderWidget,
    ),
  'configurator/set-builder': () =>
    import('@marketplace/product/configurator/widget-set-builder').then(
      (m) => m.SetBuilderWidget,
    ),
  'configurator/personalisation': () =>
    import('@marketplace/product/configurator/widget-personalisation').then(
      (m) => m.PersonalisationWidget,
    ),
  'plans/plan-comparison': () =>
    import('@marketplace/product/plans/widget-plan-comparison').then(
      (m) => m.PlanComparisonWidget,
    ),
  'plans/licence-picker': () =>
    import('@marketplace/product/plans/widget-licence-picker').then(
      (m) => m.LicencePickerWidget,
    ),
  'plans/hire-or-buy': () =>
    import('@marketplace/product/plans/widget-hire-or-buy').then(
      (m) => m.HireOrBuyWidget,
    ),
  'bookings/time-slots': () =>
    import('@marketplace/product/bookings/widget-time-slots').then(
      (m) => m.TimeSlotsWidget,
    ),
  'bookings/stay-calendar': () =>
    import('@marketplace/product/bookings/widget-stay-calendar').then(
      (m) => m.StayCalendarWidget,
    ),
  'bookings/timetable': () =>
    import('@marketplace/product/bookings/widget-timetable').then(
      (m) => m.TimetableWidget,
    ),
  'bookings/group-size': () =>
    import('@marketplace/product/bookings/widget-group-size').then(
      (m) => m.GroupSizeWidget,
    ),
  'requests/quote-request': () =>
    import('@marketplace/product/requests/widget-quote-request').then(
      (m) => m.QuoteRequestWidget,
    ),
  'requests/sample-request': () =>
    import('@marketplace/product/requests/widget-sample-request').then(
      (m) => m.SampleRequestWidget,
    ),
  'requests/document-request': () =>
    import('@marketplace/product/requests/widget-document-request').then(
      (m) => m.DocumentRequestWidget,
    ),
  'requests/made-to-order': () =>
    import('@marketplace/product/requests/widget-made-to-order').then(
      (m) => m.MadeToOrderWidget,
    ),
  'drawings/marked-drawing': () =>
    import('@marketplace/product/drawings/widget-marked-drawing').then(
      (m) => m.MarkedDrawingWidget,
    ),
  'drawings/dimensions': () =>
    import('@marketplace/product/drawings/widget-dimensions').then(
      (m) => m.DimensionsWidget,
    ),
  'drawings/floor-plan': () =>
    import('@marketplace/product/drawings/widget-floor-plan').then(
      (m) => m.FloorPlanWidget,
    ),
  'seating/seat-map': () =>
    import('@marketplace/product/seating/widget-seat-map').then(
      (m) => m.SeatMapWidget,
    ),
  'seating/view-from-the-seat': () =>
    import('@marketplace/product/seating/widget-view-from-the-seat').then(
      (m) => m.ViewFromTheSeatWidget,
    ),
  'seating/price-zones': () =>
    import('@marketplace/product/seating/widget-price-zones').then(
      (m) => m.PriceZonesWidget,
    ),
  'previews/in-your-room': () =>
    import('@marketplace/product/previews/widget-in-your-room').then(
      (m) => m.InYourRoomWidget,
    ),
  'previews/true-to-scale': () =>
    import('@marketplace/product/previews/widget-true-to-scale').then(
      (m) => m.TrueToScaleWidget,
    ),
  'previews/try-it-on': () =>
    import('@marketplace/product/previews/widget-try-it-on').then(
      (m) => m.TryItOnWidget,
    ),
  'previews/before-and-after': () =>
    import('@marketplace/product/previews/widget-before-and-after').then(
      (m) => m.BeforeAndAfterWidget,
    ),
  'samples/sample-pages': () =>
    import('@marketplace/product/samples/widget-sample-pages').then(
      (m) => m.SamplePagesWidget,
    ),
  'samples/listening-samples': () =>
    import('@marketplace/product/samples/widget-listening-samples').then(
      (m) => m.ListeningSamplesWidget,
    ),
  'samples/close-up': () =>
    import('@marketplace/product/samples/widget-close-up').then(
      (m) => m.CloseUpWidget,
    ),
  'samples/example-gallery': () =>
    import('@marketplace/product/samples/widget-example-gallery').then(
      (m) => m.ExampleGalleryWidget,
    ),
  'places/what-is-nearby': () =>
    import('@marketplace/product/places/widget-what-is-nearby').then(
      (m) => m.WhatIsNearbyWidget,
    ),
  'places/route-map': () =>
    import('@marketplace/product/places/widget-route-map').then(
      (m) => m.RouteMapWidget,
    ),
  'places/service-area': () =>
    import('@marketplace/product/places/widget-service-area').then(
      (m) => m.ServiceAreaWidget,
    ),
  'places/where-it-comes-from': () =>
    import('@marketplace/product/places/widget-where-it-comes-from').then(
      (m) => m.WhereItComesFromWidget,
    ),
  'measurements/measured-curve': () =>
    import('@marketplace/product/measurements/widget-measured-curve').then(
      (m) => m.MeasuredCurveWidget,
    ),
  'measurements/benchmark': () =>
    import('@marketplace/product/measurements/widget-benchmark').then(
      (m) => m.BenchmarkWidget,
    ),
  'measurements/what-it-saves': () =>
    import('@marketplace/product/measurements/widget-what-it-saves').then(
      (m) => m.WhatItSavesWidget,
    ),
  'proof/certificate-card': () =>
    import('@marketplace/product/proof/widget-certificate-card').then(
      (m) => m.CertificateCardWidget,
    ),
  'proof/approval-marks': () =>
    import('@marketplace/product/proof/widget-approval-marks').then(
      (m) => m.ApprovalMarksWidget,
    ),
  'proof/expert-opinion': () =>
    import('@marketplace/product/proof/widget-expert-opinion').then(
      (m) => m.ExpertOpinionWidget,
    ),
  'proof/licence-check': () =>
    import('@marketplace/product/proof/widget-licence-check').then(
      (m) => m.LicenceCheckWidget,
    ),
  'people/person-card': () =>
    import('@marketplace/product/people/widget-person-card').then(
      (m) => m.PersonCardWidget,
    ),
  'people/team-list': () =>
    import('@marketplace/product/people/widget-team-list').then(
      (m) => m.TeamListWidget,
    ),
  'people/qualifications': () =>
    import('@marketplace/product/people/widget-qualifications').then(
      (m) => m.QualificationsWidget,
    ),
  'seasons/month-calendar': () =>
    import('@marketplace/product/seasons/widget-month-calendar').then(
      (m) => m.MonthCalendarWidget,
    ),
  'seasons/best-period': () =>
    import('@marketplace/product/seasons/widget-best-period').then(
      (m) => m.BestPeriodWidget,
    ),
  'seasons/due-dates': () =>
    import('@marketplace/product/seasons/widget-due-dates').then(
      (m) => m.DueDatesWidget,
    ),
  'guidance/step-guide': () =>
    import('@marketplace/product/guidance/widget-step-guide').then(
      (m) => m.StepGuideWidget,
    ),
  'guidance/care-advice': () =>
    import('@marketplace/product/guidance/widget-care-advice').then(
      (m) => m.CareAdviceWidget,
    ),
  'guidance/rules-and-conditions': () =>
    import('@marketplace/product/guidance/widget-rules-and-conditions').then(
      (m) => m.RulesAndConditionsWidget,
    ),
  'guidance/warning': () =>
    import('@marketplace/product/guidance/widget-warning').then(
      (m) => m.WarningWidget,
    ),
  'progress/goal-progress': () =>
    import('@marketplace/product/progress/widget-goal-progress').then(
      (m) => m.GoalProgressWidget,
    ),
  'progress/stage-tracker': () =>
    import('@marketplace/product/progress/widget-stage-tracker').then(
      (m) => m.StageTrackerWidget,
    ),
  'progress/lead-time': () =>
    import('@marketplace/product/progress/widget-lead-time').then(
      (m) => m.LeadTimeWidget,
    ),
  'sets/goes-well-with': () =>
    import('@marketplace/product/sets/widget-goes-well-with').then(
      (m) => m.GoesWellWithWidget,
    ),
  'sets/substitutes': () =>
    import('@marketplace/product/sets/widget-substitutes').then(
      (m) => m.SubstitutesWidget,
    ),
  'sets/missing-from-my-set': () =>
    import('@marketplace/product/sets/widget-missing-from-my-set').then(
      (m) => m.MissingFromMySetWidget,
    ),
};
