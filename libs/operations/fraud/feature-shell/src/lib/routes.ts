import { Routes } from '@angular/router';
import { unsavedGuard } from '@marketplace/core/editor/util';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Accounts whose payments look wrong.
 * Whoever may look sees the cases. Only those who decide change the rules.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.fraud.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Fraud alerts',
        resolve: { page: pageLayout('operations/fraud/fraud-alerts') },
        loadComponent: async () =>
          (await import('@marketplace/operations/fraud/feature-fraud-alerts'))
            .FraudAlertsPage,
      },
      {
        path: 'fraud-rules',
        title: 'Fraud rules',
        canMatch: [permissionGuard('operations.fraud.manage')],
        canDeactivate: [unsavedGuard],
        resolve: { page: pageLayout('operations/fraud/fraud-rules') },
        loadComponent: async () =>
          (await import('@marketplace/operations/fraud/feature-fraud-rules'))
            .FraudRulesPage,
      },
      {
        path: 'fraud-case/:id',
        title: 'Fraud case',
        resolve: { page: pageLayout('operations/fraud/fraud-case') },
        loadComponent: async () =>
          (await import('@marketplace/operations/fraud/feature-fraud-case'))
            .FraudCasePage,
      },
    ],
  },
];
