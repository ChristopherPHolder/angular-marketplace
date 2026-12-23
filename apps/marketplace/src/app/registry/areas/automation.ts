// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'workflows',
    canMatch: [moduleGuard('automation/workflows')],
    data: { domainPermission: 'automation.workflows.view' },
    loadChildren: () =>
      import('@marketplace/automation/workflows/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'runs',
    canMatch: [moduleGuard('automation/runs')],
    data: { domainPermission: 'automation.runs.view' },
    loadChildren: () =>
      import('@marketplace/automation/runs/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
