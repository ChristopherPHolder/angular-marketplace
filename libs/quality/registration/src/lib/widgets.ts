// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/open-findings': () =>
    import('@marketplace/quality/home/widget-open-findings').then(
      (m) => m.OpenFindingsWidget,
    ),
  'home/severity-mix': () =>
    import('@marketplace/quality/home/widget-severity-mix').then(
      (m) => m.SeverityMixWidget,
    ),
  'home/actions-overdue': () =>
    import('@marketplace/quality/home/widget-actions-overdue').then(
      (m) => m.ActionsOverdueWidget,
    ),
  'inspection-plans/uncovered-categories': () =>
    import(
      '@marketplace/quality/inspection-plans/widget-uncovered-categories'
    ).then((m) => m.UncoveredCategoriesWidget),
  'inspection-plans/due-inspections': () =>
    import('@marketplace/quality/inspection-plans/widget-due-inspections').then(
      (m) => m.DueInspectionsWidget,
    ),
  'inspection-plans/new-versions': () =>
    import('@marketplace/quality/inspection-plans/widget-new-versions').then(
      (m) => m.NewVersionsWidget,
    ),
  'incoming/batches-waiting': () =>
    import('@marketplace/quality/incoming/widget-batches-waiting').then(
      (m) => m.BatchesWaitingWidget,
    ),
  'incoming/failing-supplier': () =>
    import('@marketplace/quality/incoming/widget-failing-supplier').then(
      (m) => m.FailingSupplierWidget,
    ),
  'incoming/hold-area': () =>
    import('@marketplace/quality/incoming/widget-hold-area').then(
      (m) => m.HoldAreaWidget,
    ),
  'nonconformities/cost-of-quality': () =>
    import('@marketplace/quality/nonconformities/widget-cost-of-quality').then(
      (m) => m.CostOfQualityWidget,
    ),
  'nonconformities/top-defect': () =>
    import('@marketplace/quality/nonconformities/widget-top-defect').then(
      (m) => m.TopDefectWidget,
    ),
  'nonconformities/repeat-defects': () =>
    import('@marketplace/quality/nonconformities/widget-repeat-defects').then(
      (m) => m.RepeatDefectsWidget,
    ),
  'corrective-actions/overdue-actions': () =>
    import(
      '@marketplace/quality/corrective-actions/widget-overdue-actions'
    ).then((m) => m.OverdueActionsWidget),
  'corrective-actions/awaiting-verification': () =>
    import(
      '@marketplace/quality/corrective-actions/widget-awaiting-verification'
    ).then((m) => m.AwaitingVerificationWidget),
  'corrective-actions/owners': () =>
    import('@marketplace/quality/corrective-actions/widget-owners').then(
      (m) => m.OwnersWidget,
    ),
  'audits-supplier/next-audit': () =>
    import('@marketplace/quality/audits-supplier/widget-next-audit').then(
      (m) => m.NextAuditWidget,
    ),
  'audits-supplier/low-scores': () =>
    import('@marketplace/quality/audits-supplier/widget-low-scores').then(
      (m) => m.LowScoresWidget,
    ),
  'audits-supplier/open-findings': () =>
    import('@marketplace/quality/audits-supplier/widget-open-findings').then(
      (m) => m.OpenFindingsWidget,
    ),
  'lab-tests/failed-tests': () =>
    import('@marketplace/quality/lab-tests/widget-failed-tests').then(
      (m) => m.FailedTestsWidget,
    ),
  'lab-tests/expiring-reports': () =>
    import('@marketplace/quality/lab-tests/widget-expiring-reports').then(
      (m) => m.ExpiringReportsWidget,
    ),
  'lab-tests/lab-turnaround': () =>
    import('@marketplace/quality/lab-tests/widget-lab-turnaround').then(
      (m) => m.LabTurnaroundWidget,
    ),
  'standards/changes-ahead': () =>
    import('@marketplace/quality/standards/widget-changes-ahead').then(
      (m) => m.ChangesAheadWidget,
    ),
  'standards/non-covered': () =>
    import('@marketplace/quality/standards/widget-non-covered').then(
      (m) => m.NonCoveredWidget,
    ),
  'standards/owners': () =>
    import('@marketplace/quality/standards/widget-owners').then(
      (m) => m.OwnersWidget,
    ),
  'complaint-analysis/rising-complaints': () =>
    import(
      '@marketplace/quality/complaint-analysis/widget-rising-complaints'
    ).then((m) => m.RisingComplaintsWidget),
  'complaint-analysis/worst-product': () =>
    import('@marketplace/quality/complaint-analysis/widget-worst-product').then(
      (m) => m.WorstProductWidget,
    ),
  'complaint-analysis/open-investigations': () =>
    import(
      '@marketplace/quality/complaint-analysis/widget-open-investigations'
    ).then((m) => m.OpenInvestigationsWidget),
  'batch-tracing/expiring-batches': () =>
    import('@marketplace/quality/batch-tracing/widget-expiring-batches').then(
      (m) => m.ExpiringBatchesWidget,
    ),
  'batch-tracing/traced-units': () =>
    import('@marketplace/quality/batch-tracing/widget-traced-units').then(
      (m) => m.TracedUnitsWidget,
    ),
  'batch-tracing/quarantine': () =>
    import('@marketplace/quality/batch-tracing/widget-quarantine').then(
      (m) => m.QuarantineWidget,
    ),
  'authentication-lab/in-the-queue': () =>
    import('@marketplace/quality/authentication-lab/widget-in-the-queue').then(
      (m) => m.InTheQueueWidget,
    ),
  'authentication-lab/fakes-found': () =>
    import('@marketplace/quality/authentication-lab/widget-fakes-found').then(
      (m) => m.FakesFoundWidget,
    ),
  'authentication-lab/turnaround': () =>
    import('@marketplace/quality/authentication-lab/widget-turnaround').then(
      (m) => m.TurnaroundWidget,
    ),
  'photo-standards/failing-photos': () =>
    import('@marketplace/quality/photo-standards/widget-failing-photos').then(
      (m) => m.FailingPhotosWidget,
    ),
  'photo-standards/guideline-views': () =>
    import('@marketplace/quality/photo-standards/widget-guideline-views').then(
      (m) => m.GuidelineViewsWidget,
    ),
  'photo-standards/resubmitted': () =>
    import('@marketplace/quality/photo-standards/widget-resubmitted').then(
      (m) => m.ResubmittedWidget,
    ),
};
