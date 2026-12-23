// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('automation/home')],
    data: { domainPermission: 'automation.home.view' },
    loadChildren: () =>
      import('@marketplace/automation/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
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
    path: 'templates',
    canMatch: [moduleGuard('automation/templates')],
    data: { domainPermission: 'automation.templates.view' },
    loadChildren: () =>
      import('@marketplace/automation/templates/feature-shell').then(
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
  {
    path: 'approvals',
    canMatch: [moduleGuard('automation/approvals')],
    data: { domainPermission: 'automation.approvals.view' },
    loadChildren: () =>
      import('@marketplace/automation/approvals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'schedules',
    canMatch: [moduleGuard('automation/schedules')],
    data: { domainPermission: 'automation.schedules.view' },
    loadChildren: () =>
      import('@marketplace/automation/schedules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'decision-tables',
    canMatch: [moduleGuard('automation/decision-tables')],
    data: { domainPermission: 'automation.decision-tables.view' },
    loadChildren: () =>
      import('@marketplace/automation/decision-tables/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'connectors',
    canMatch: [moduleGuard('automation/connectors')],
    data: { domainPermission: 'automation.connectors.view' },
    loadChildren: () =>
      import('@marketplace/automation/connectors/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'data-flows',
    canMatch: [moduleGuard('automation/data-flows')],
    data: { domainPermission: 'automation.data-flows.view' },
    loadChildren: () =>
      import('@marketplace/automation/data-flows/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'robots',
    canMatch: [moduleGuard('automation/robots')],
    data: { domainPermission: 'automation.robots.view' },
    loadChildren: () =>
      import('@marketplace/automation/robots/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
