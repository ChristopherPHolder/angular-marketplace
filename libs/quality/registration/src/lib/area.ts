// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const qualityArea: AreaRegistration = {
  path: 'quality',
  isForStaff: true,
  domains: [
    'home',
    'inspection-plans',
    'incoming',
    'nonconformities',
    'corrective-actions',
    'audits-supplier',
    'lab-tests',
    'standards',
    'complaint-analysis',
    'batch-tracing',
    'authentication-lab',
    'photo-standards',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'quality',
    {
      home: ['open-findings', 'severity-mix', 'actions-overdue'],
      'inspection-plans': [
        'uncovered-categories',
        'due-inspections',
        'new-versions',
      ],
      incoming: ['batches-waiting', 'failing-supplier', 'hold-area'],
      nonconformities: ['cost-of-quality', 'top-defect', 'repeat-defects'],
      'corrective-actions': [
        'overdue-actions',
        'awaiting-verification',
        'owners',
      ],
      'audits-supplier': ['next-audit', 'low-scores', 'open-findings'],
      'lab-tests': ['failed-tests', 'expiring-reports', 'lab-turnaround'],
      standards: ['changes-ahead', 'non-covered', 'owners'],
      'complaint-analysis': [
        'rising-complaints',
        'worst-product',
        'open-investigations',
      ],
      'batch-tracing': ['expiring-batches', 'traced-units', 'quarantine'],
      'authentication-lab': ['in-the-queue', 'fakes-found', 'turnaround'],
      'photo-standards': ['failing-photos', 'guideline-views', 'resubmitted'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
