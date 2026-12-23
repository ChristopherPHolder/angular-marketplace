import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Other systems that workflows can use.
 * Only for people with `automation.connectors.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/connectors'),
      permissionGuard('automation.connectors.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Connectors',
        resolve: { page: pageLayout('automation/connectors/connectors') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/connectors/feature-connectors'
            )
          ).ConnectorsPage,
      },
      {
        path: 'connector/:id',
        title: 'Connector',
        resolve: { page: pageLayout('automation/connectors/connector') },
        loadComponent: async () =>
          (await import('@marketplace/automation/connectors/feature-connector'))
            .ConnectorPage,
      },
      {
        path: 'connect-an-account',
        title: 'Connect an account',
        resolve: {
          page: pageLayout('automation/connectors/connect-an-account'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/connectors/feature-connect-an-account'
            )
          ).ConnectAnAccountPage,
      },
    ],
  },
];
