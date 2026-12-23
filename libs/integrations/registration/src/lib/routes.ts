// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('integrations/home')],
    data: { domainPermission: 'integrations.home.view' },
    loadChildren: () =>
      import('@marketplace/integrations/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'connector-catalog',
    canMatch: [moduleGuard('integrations/connector-catalog')],
    data: { domainPermission: 'integrations.connector-catalog.view' },
    loadChildren: () =>
      import('@marketplace/integrations/connector-catalog/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sync-jobs',
    canMatch: [moduleGuard('integrations/sync-jobs')],
    data: { domainPermission: 'integrations.sync-jobs.view' },
    loadChildren: () =>
      import('@marketplace/integrations/sync-jobs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'field-mappings',
    canMatch: [moduleGuard('integrations/field-mappings')],
    data: { domainPermission: 'integrations.field-mappings.view' },
    loadChildren: () =>
      import('@marketplace/integrations/field-mappings/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'error-queue',
    canMatch: [moduleGuard('integrations/error-queue')],
    data: { domainPermission: 'integrations.error-queue.view' },
    loadChildren: () =>
      import('@marketplace/integrations/error-queue/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'erp',
    canMatch: [moduleGuard('integrations/erp')],
    data: { domainPermission: 'integrations.erp.view' },
    loadChildren: () =>
      import('@marketplace/integrations/erp/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'edi',
    canMatch: [moduleGuard('integrations/edi')],
    data: { domainPermission: 'integrations.edi.view' },
    loadChildren: () =>
      import('@marketplace/integrations/edi/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'files',
    canMatch: [moduleGuard('integrations/files')],
    data: { domainPermission: 'integrations.files.view' },
    loadChildren: () =>
      import('@marketplace/integrations/files/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'events-stream',
    canMatch: [moduleGuard('integrations/events-stream')],
    data: { domainPermission: 'integrations.events-stream.view' },
    loadChildren: () =>
      import('@marketplace/integrations/events-stream/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'api-usage',
    canMatch: [moduleGuard('integrations/api-usage')],
    data: { domainPermission: 'integrations.api-usage.view' },
    loadChildren: () =>
      import('@marketplace/integrations/api-usage/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'environments',
    canMatch: [moduleGuard('integrations/environments')],
    data: { domainPermission: 'integrations.environments.view' },
    loadChildren: () =>
      import('@marketplace/integrations/environments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'monitoring',
    canMatch: [moduleGuard('integrations/monitoring')],
    data: { domainPermission: 'integrations.monitoring.view' },
    loadChildren: () =>
      import('@marketplace/integrations/monitoring/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
